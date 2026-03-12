export interface CurrencyConfig {
  code: string;
  symbol: string;
  name: string;
}

export const SUPPORTED_CURRENCIES: Record<string, CurrencyConfig> = {
  EUR: { code: "EUR", symbol: "\u20ac", name: "Euro" },
  GBP: { code: "GBP", symbol: "\u00a3", name: "British Pound" },
  USD: { code: "USD", symbol: "$", name: "US Dollar" },
  RON: { code: "RON", symbol: "lei", name: "Romanian Leu" },
};

export function formatCurrency(amount: number, currency: string = "EUR"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getCurrencySymbol(currency: string): string {
  return SUPPORTED_CURRENCIES[currency]?.symbol ?? currency;
}

export function getCurrencyList(): CurrencyConfig[] {
  return Object.values(SUPPORTED_CURRENCIES);
}
