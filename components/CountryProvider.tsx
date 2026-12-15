"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  defaultCountry,
  detectCountryFromTimezone,
  isCountryCode,
  type CountryCode,
} from "@/data/countries";

const STORAGE_KEY = "ths-country";

interface CountryContextValue {
  country: CountryCode;
  setCountry: (code: CountryCode) => void;
  /** True once the stored/detected country has been applied client-side. */
  ready: boolean;
}

const CountryContext = createContext<CountryContextValue | null>(null);

/**
 * Provides the visitor's selected country to the whole app.
 *
 * Resolution order:
 * 1. Manual selection persisted in localStorage (remembered forever).
 * 2. Reliable timezone-based geolocation suggestion (no redirects, no
 *    external requests, no consent banner required).
 * 3. Default country (United States).
 */
export function CountryProvider({ children }: { children: React.ReactNode }) {
  const [country, setCountryState] = useState<CountryCode>(defaultCountry);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      // localStorage can be unavailable (private mode) — ignore.
    }
    setCountryState(
      isCountryCode(stored) ? stored : detectCountryFromTimezone()
    );
    setReady(true);
  }, []);

  const setCountry = useCallback((code: CountryCode) => {
    setCountryState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Persistence failure is non-fatal; selection lasts for the session.
    }
  }, []);

  const value = useMemo(
    () => ({ country, setCountry, ready }),
    [country, setCountry, ready]
  );

  return (
    <CountryContext.Provider value={value}>{children}</CountryContext.Provider>
  );
}

export function useCountry(): CountryContextValue {
  const context = useContext(CountryContext);
  if (!context) {
    throw new Error("useCountry must be used within a CountryProvider");
  }
  return context;
}
