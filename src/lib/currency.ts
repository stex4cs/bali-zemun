"use client";

import { useSyncExternalStore } from "react";
import { currencies, defaultCurrency, type Currency } from "./site";

const KEY = "bali.currency";
const EVENT = "bali:currency";

export function getCurrency(): Currency {
  try {
    const v = localStorage.getItem(KEY);
    if (v && (currencies as readonly string[]).includes(v)) return v as Currency;
  } catch {}
  return defaultCurrency;
}

export function setCurrency(value: Currency) {
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** The visitor's chosen currency (remembered in this browser). */
export function useCurrency(): Currency {
  return useSyncExternalStore(subscribe, getCurrency, () => defaultCurrency);
}
