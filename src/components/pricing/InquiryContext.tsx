import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { PricingMode } from '@/data/pricing';

/** Numbers carried over from the savings calculator into the inquiry form. */
export interface SavingsEstimate {
  projectTypeLabel: string;
  agencyPrice: number;
  qweryoPrice: number;
  savedAmount: number;
}

export interface InquirySelection {
  mode: PricingMode;
  /** Plan id from src/data/pricing.ts, or '' when the visitor is not sure yet. */
  planId: string;
  estimate?: SavingsEstimate;
}

interface InquiryContextValue {
  selection: InquirySelection;
  setSelection: (selection: InquirySelection) => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

/** Shares the inquiry pre-fill between the savings calculator, pricing cards and the form. */
export function InquiryProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<InquirySelection>({ mode: 'websites', planId: '' });
  const value = useMemo(() => ({ selection, setSelection }), [selection]);
  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>;
}

export function useInquiry(): InquiryContextValue {
  const context = useContext(InquiryContext);
  if (!context) throw new Error('useInquiry must be used inside <InquiryProvider>');
  return context;
}
