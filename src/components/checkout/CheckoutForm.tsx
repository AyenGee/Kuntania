"use client";

import { shipping } from "@content/site";
import Image from "next/image";
import Link from "next/link";
import { useActionState, useState } from "react";
import {
  placeOrderAction,
  type CheckoutState,
} from "@/app/(site)/(narrow)/checkout/actions";
import { Totals } from "@/components/cart/Totals";
import { Field, Honeypot, SelectField, SubmitButton } from "@/components/forms/Field";
import type { Resolution } from "@/lib/cart-resolve";
import { formatZar } from "@/lib/money";
import { PROVINCES } from "@/lib/provinces";
import { useCart } from "@/lib/use-cart";
import { useDeliveryChoice } from "@/lib/use-delivery-choice";
import { usePricedCart } from "@/lib/use-priced-cart";
import { saPhoneHandlers } from "@/components/forms/phone";
import { PaymentRedirectForm } from "./PaymentRedirectForm";
import { FormAlert } from "@/components/forms/FormAlert";

const initial: CheckoutState = { ok: false };

export function CheckoutForm() {
  const { items, ready } = useCart();
  // Chosen on the cart page; can be changed here too.
  const [method, setMethod] = useDeliveryChoice();
  const [codeInput, setCodeInput] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  // The courier fee depends on where we deliver, so the postal code re-prices the order.
  const [postalCode, setPostalCode] = useState(initial.values?.postalCode ?? "");
  const [state, action, pending] = useActionState(
    async (prev: CheckoutState, formData: FormData) => {
      const next = await placeOrderAction(prev, formData);
      // A failed submit may mean stock or prices changed: re-check so the page is current.
      setRefreshKey((k) => k + 1);
      return next;
    },
    initial,
  );
  const {
    state: priced,
    notices,
    dismissNotices,
  } = usePricedCart(
    items,
    method,
    appliedCode,
    refreshKey,
    /^\d{4}$/.test(postalCode) ? postalCode : null,
  );

  // Re-pricing (a new postal code, a discount code) must not replace the form with a loading
  // message: that would wipe everything the customer has typed. Keep showing the last priced
  // order until the new one arrives.
  const [lastResolution, setLastResolution] = useState<Resolution | null>(null);
  if (priced.status === "ready" && priced.resolution !== lastResolution) {
    setLastResolution(priced.resolution);
  }

  // Order created: hand the customer to the payment page (the form must not be re-submitted).
  if (state.ok && state.payment) return <PaymentRedirectForm payment={state.payment} />;

  const errors = state.fieldErrors ?? {};
  const v = state.values ?? {};

  if (!ready) return <p aria-busy="true">Loading checkout…</p>;

  if (items.length === 0) {
    return (
      <div>
        <p>Your cart is empty.</p>
        <Link
          href="/shop"
          className="mt-4 inline-block rounded-control bg-brand px-5 py-2.5 text-brand-contrast"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  if (priced.status === "error" && !lastResolution) {
    return (
      <p role="alert" className="text-danger">
        We couldn&rsquo;t load your order just now. Please refresh the page and try again.
      </p>
    );
  }
  const resolution = priced.status === "ready" ? priced.resolution : lastResolution;
  if (!resolution) return <p aria-busy="true">Loading checkout…</p>;
  const repricing = priced.status !== "ready";
  const collecting = method === "COLLECTION";
  const localCollection = shipping.localCollection;
  const methodLabel =
    resolution.shippingOptions.find((o) => o.method === method)?.label ?? "Shipping";
  // Only send the code if the server accepted it.
  const codeToSubmit = resolution.discount ? (appliedCode ?? "") : "";

  return (
    <form
      action={action}
      className="relative grid gap-8 md:grid-cols-[3fr_2fr]"
      noValidate
    >
      <Honeypot />
      <input type="hidden" name="cart" value={JSON.stringify(resolution.effectiveCart)} />
      <input type="hidden" name="discountCode" value={codeToSubmit} />

      <div className="space-y-8">
        {(state.message || notices.length > 0) && (
          <div className="space-y-2 rounded-control border-2 border-danger p-4">
            <FormAlert message={state.message} className="" />
            {notices.map((n) => (
              <p key={n} role="status">
                {n}
              </p>
            ))}
            {notices.length > 0 && (
              <button
                type="button"
                onClick={dismissNotices}
                className="text-sm underline"
              >
                Dismiss
              </button>
            )}
          </div>
        )}

        {resolution.shippingOptions.length > 1 && (
          <fieldset className="space-y-2">
            <legend className="mb-2 text-xl font-semibold">Delivery or collection</legend>
            {resolution.shippingOptions.map((o) => (
              <label key={o.method} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="deliveryMethod"
                  value={o.method}
                  checked={method === o.method}
                  onChange={() => setMethod(o.method)}
                />
                {o.label} ({o.costCents === 0 ? "Free" : formatZar(o.costCents)})
              </label>
            ))}
            {collecting && localCollection && (
              <p className="pt-1 text-sm text-ink-muted">
                {localCollection.instructions}
              </p>
            )}
          </fieldset>
        )}
        {resolution.shippingOptions.length <= 1 && (
          <input type="hidden" name="deliveryMethod" value={method} />
        )}

        <fieldset className="space-y-4">
          <legend className="mb-2 text-xl font-semibold">Contact</legend>
          <Field
            id="email"
            label="Email"
            type="email"
            required
            autoComplete="email"
            defaultValue={v.email}
            error={errors.email}
          />
          <Field
            id="phone"
            label="Mobile number"
            type="tel"
            required
            autoComplete="tel"
            hint="South African number, e.g. +27 82 123 4567"
            {...saPhoneHandlers}
            defaultValue={v.phone}
            error={errors.phone}
          />
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="mb-2 text-xl font-semibold">
            {collecting ? "Your name" : "Delivery address"}
          </legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              id="firstName"
              label="First name"
              required
              autoComplete="given-name"
              defaultValue={v.firstName}
              error={errors.firstName}
            />
            <Field
              id="lastName"
              label="Last name"
              required
              autoComplete="family-name"
              defaultValue={v.lastName}
              error={errors.lastName}
            />
          </div>
          {/* Kept mounted (just hidden) so typed values survive switching to collection. */}
          <div hidden={collecting} className="space-y-4">
            <Field
              id="addressLine1"
              label="Street address"
              required
              autoComplete="address-line1"
              defaultValue={v.addressLine1}
              error={errors.addressLine1}
            />
            <Field
              id="addressLine2"
              label="Apartment, complex or building (optional)"
              autoComplete="address-line2"
              defaultValue={v.addressLine2}
              error={errors.addressLine2}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                id="suburb"
                label="Suburb"
                required
                autoComplete="address-level3"
                defaultValue={v.suburb}
                error={errors.suburb}
              />
              <Field
                id="city"
                label="City / town"
                required
                autoComplete="address-level2"
                defaultValue={v.city}
                error={errors.city}
              />
              <SelectField
                id="province"
                label="Province"
                required
                options={PROVINCES}
                placeholder="Choose a province"
                defaultValue={v.province ?? ""}
                error={errors.province}
              />
              <Field
                id="postalCode"
                label="Postal code"
                required
                inputMode="numeric"
                maxLength={4}
                autoComplete="postal-code"
                defaultValue={v.postalCode}
                onChange={(e) => setPostalCode(e.target.value.trim())}
                error={errors.postalCode}
              />
            </div>
            <Field
              id="deliveryNotes"
              label="Delivery notes (optional)"
              multiline
              hint="For example, gate codes or the best time to deliver."
              defaultValue={v.deliveryNotes}
              error={errors.deliveryNotes}
            />
          </div>
        </fieldset>

        <div className="space-y-3">
          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              name="marketingOptIn"
              defaultChecked={v.marketingOptIn === "on"}
              className="mt-1"
            />
            <span>Email me news and offers from Kunta Nia (optional).</span>
          </label>
          <div>
            <label className="flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                name="acceptTerms"
                required
                defaultChecked={v.acceptTerms === "on"}
                aria-describedby={errors.acceptTerms ? "acceptTerms-error" : undefined}
                className="mt-1"
              />
              <span>
                I have read and accept the{" "}
                <Link href="/terms" target="_blank" className="underline">
                  Terms &amp; Conditions
                </Link>{" "}
                and{" "}
                <Link href="/privacy" target="_blank" className="underline">
                  Privacy Policy
                </Link>
                . <span aria-hidden="true">*</span>
              </span>
            </label>
            {errors.acceptTerms && (
              <p id="acceptTerms-error" className="mt-1 text-sm text-danger">
                {errors.acceptTerms}
              </p>
            )}
          </div>
        </div>
      </div>

      <aside className="h-fit space-y-4 rounded-card border border-line bg-surface-muted p-5">
        <h2 className="text-xl font-semibold">Order summary</h2>
        <ul className="space-y-3">
          {resolution.lines.map((l) => (
            <li key={l.productId} className="flex items-center gap-3 text-sm">
              {l.imageSrc && (
                <Image
                  src={l.imageSrc}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-control object-cover"
                />
              )}
              <span className="flex-1">
                {l.name} × {l.quantity}
              </span>
              <span>{formatZar(l.lineTotalCents)}</span>
            </li>
          ))}
        </ul>

        <div>
          <label htmlFor="discount-code" className="mb-1 block text-sm font-medium">
            Discount code (optional)
          </label>
          <div className="flex gap-2">
            <input
              id="discount-code"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              onKeyDown={(e) => {
                // Enter applies the code instead of submitting the order.
                if (e.key === "Enter") {
                  e.preventDefault();
                  setAppliedCode(codeInput.trim() || null);
                }
              }}
              autoComplete="off"
              aria-describedby="discount-status"
              className="w-full rounded-control border border-control bg-surface px-3 py-2"
            />
            <button
              type="button"
              onClick={() => setAppliedCode(codeInput.trim() || null)}
              className="rounded-control border border-control px-4"
            >
              Apply
            </button>
          </div>
          <p
            id="discount-status"
            role="status"
            className={`mt-1 text-sm ${resolution.discountError || errors.discountCode ? "text-danger" : ""}`}
          >
            {resolution.discountError ??
              errors.discountCode ??
              (resolution.discount ? `Code ${resolution.discount.code} applied.` : "")}
          </p>
        </div>

        <Totals resolution={resolution} shippingLabel={`Shipping (${methodLabel})`} />
        <SubmitButton
          pending={pending || repricing}
          pendingLabel={repricing && !pending ? "Updating total…" : "Sending…"}
        >
          Place order and pay
        </SubmitButton>
        <p className="text-sm text-ink-muted">
          You&rsquo;ll be taken to our secure payment partner to pay.
        </p>
      </aside>
    </form>
  );
}
