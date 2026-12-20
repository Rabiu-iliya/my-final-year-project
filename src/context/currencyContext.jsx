import { createContext, useContext, useState } from "react";
import { currencies } from "../config/currencies";
import { detectRegion } from "../utils/detectRegion";

const CurrencyContext = createContext(null);

const getInitialCountry = () => {
  try {
    const stored = localStorage.getItem("currency");
    if (!stored) return detectRegion();

    let value = stored;
    try { value = JSON.parse(stored); } catch { /* Older saved values may be plain codes. */ }

    if (typeof value === "string" && currencies[value]) return value;
    if (value && typeof value === "object" && value.code) {
      const legacyCountry = Object.keys(currencies).find((country) => currencies[country].code === value.code);
      if (legacyCountry) return legacyCountry;
    }
  } catch {
    // Storage can be unavailable in private browsing; keep the regional default.
  }
  return detectRegion();
};

export const CurrencyProvider = ({ children }) => {
  const [countryCode, setCountryCode] = useState(getInitialCountry);
  const currency = currencies[countryCode] || currencies.NG;

  const changeCurrency = (countryCode) => {
    if (!currencies[countryCode]) return;
    setCountryCode(countryCode);
    try { localStorage.setItem("currency", countryCode); } catch { /* Keep the choice for this session. */ }
  };

  return (
    <CurrencyContext.Provider value={{ currency, countryCode, changeCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);
