"use client";

import { useSyncExternalStore } from "react";
import type { ShippingMethod } from "@/lib/shipping";

/**
 * The customer's choice between delivery and collection. It is picked on the cart page (so the
 * total they see is the total they pay) and carried to checkout through localStorage. Only the
 * method name is stored; the server still decides what it costs and whether it is offered.
 */
export const DELIVERY_CHOICE_KEY = "kuntania.delivery.v1";
const EVENT = "kuntania:delivery-changed";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange); // other tabs
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getSnapshot(): ShippingMethod {
  try {
    return window.localStorage.getItem(DELIVERY_CHOICE_KEY) === "COLLECTION"
      ? "COLLECTION"
      : "COURIER";
  } catch {
    return "COURIER";
  }
}

export function useDeliveryChoice(): [ShippingMethod, (method: ShippingMethod) => void] {
  const method = useSyncExternalStore<ShippingMethod>(
    subscribe,
    getSnapshot,
    () => "COURIER",
  );
  const set = (next: ShippingMethod) => {
    try {
      window.localStorage.setItem(DELIVERY_CHOICE_KEY, next);
    } catch {
      // Storage unavailable: the choice just won't carry over.
    }
    window.dispatchEvent(new Event(EVENT));
  };
  return [method, set];
}
