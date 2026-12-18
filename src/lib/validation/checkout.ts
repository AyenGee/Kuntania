import { collectionAddress } from "@content/site";
import { z } from "zod";
import { PROVINCE_VALUES } from "@/lib/provinces";
import { normaliseSaPhone } from "./forms";

const text = (max: number) => z.string().trim().max(max);

const saPhone = z
  .string()
  .trim()
  .min(1, "Please enter your mobile number")
  .transform((v, ctx) => {
    const n = normaliseSaPhone(v);
    if (!n) {
      ctx.addIssue({
        code: "custom",
        message: "Enter a valid South African mobile number",
      });
      return z.NEVER;
    }
    return n;
  });

const optionalText = (max: number) =>
  text(max).transform((v) => (v === "" ? undefined : v));

/** Untrusted cart JSON from the form. Quantities are re-validated against stock server-side. */
const cartJson = z.string().transform((raw, ctx) => {
  try {
    return z
      .array(
        z.object({
          productId: z.string().min(1).max(64),
          quantity: z.number().int().min(1).max(1000),
        }),
      )
      .max(50)
      .parse(JSON.parse(raw));
  } catch {
    ctx.addIssue({
      code: "custom",
      message: "Your cart could not be read. Please try again.",
    });
    return z.NEVER;
  }
});

const baseSchema = z.object({
  email: z.email("Please enter a valid email address").max(254),
  firstName: text(60).min(1, "Please enter your first name"),
  lastName: text(60).min(1, "Please enter your last name"),
  phone: saPhone,
  // The address is only required for delivery: a customer collecting gives none (see below).
  addressLine1: text(120).optional(),
  addressLine2: optionalText(120),
  suburb: text(80).optional(),
  city: text(80).optional(),
  province: z.enum(PROVINCE_VALUES, "Please choose your province").optional(),
  postalCode: z
    .string()
    .trim()
    .regex(/^\d{4}$/, "Postal code must be 4 digits")
    .optional(),
  deliveryMethod: z.enum(["COURIER", "PICKUP_POINT", "COLLECTION"]).default("COURIER"),
  deliveryNotes: optionalText(500),
  discountCode: optionalText(40),
  /** Checkbox: absent when unticked, "on" when ticked. */
  marketingOptIn: z
    .string()
    .optional()
    .transform((v) => v === "on"),
  acceptTerms: z.literal("on", "Please accept the Terms & Conditions and Privacy Policy"),
  cart: cartJson,
  /** Honeypot. */
  website: z.string().max(0).optional(),
});

const REQUIRED_FOR_DELIVERY = {
  addressLine1: "Please enter your street address",
  suburb: "Please enter your suburb",
  city: "Please enter your city or town",
  province: "Please choose your province",
  postalCode: "Postal code must be 4 digits",
} as const;

/**
 * Delivery needs a full address. Collection needs none: the order is stored with the collection
 * location instead, so everything downstream (admin, emails, packing slip) keeps working.
 */
const ADDRESS_FIELDS = [
  "addressLine1",
  "addressLine2",
  "suburb",
  "city",
  "province",
  "postalCode",
  "deliveryNotes",
] as const;

/** A customer collecting may have typed an address before switching: ignore it, don't reject it. */
function dropAddressForCollection(raw: unknown): unknown {
  if (!raw || typeof raw !== "object") return raw;
  const input = raw as Record<string, unknown>;
  if (input.deliveryMethod !== "COLLECTION") return input;
  const copy = { ...input };
  for (const field of ADDRESS_FIELDS) delete copy[field];
  // These two are always sent by the form (empty when unused).
  copy.addressLine2 = "";
  copy.deliveryNotes = "";
  return copy;
}

const checkedSchema = baseSchema
  .superRefine((d, ctx) => {
    if (d.deliveryMethod === "COLLECTION") return;
    for (const [field, message] of Object.entries(REQUIRED_FOR_DELIVERY)) {
      const value = d[field as keyof typeof REQUIRED_FOR_DELIVERY];
      if (!value) ctx.addIssue({ code: "custom", path: [field], message });
    }
  })
  .transform((d) => {
    if (d.deliveryMethod === "COLLECTION") {
      return {
        ...d,
        ...collectionAddress,
        addressLine2: undefined,
        deliveryNotes: undefined,
      };
    }
    return {
      ...d,
      addressLine1: d.addressLine1 as string,
      suburb: d.suburb as string,
      city: d.city as string,
      province: d.province as NonNullable<typeof d.province>,
      postalCode: d.postalCode as string,
    };
  });

export const checkoutSchema = z.preprocess(dropAddressForCollection, checkedSchema);

export type CheckoutInput = z.output<typeof checkedSchema>;
