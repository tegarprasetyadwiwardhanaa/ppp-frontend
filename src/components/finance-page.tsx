import { FinancePageEnhanced } from "./finance-page-enhanced";

interface FinancePageProps {
  userEmail: string;
  onNavigate: (page: string) => void;
}

export function FinancePage({ userEmail, onNavigate }: FinancePageProps) {
  return (
    <div className="w-full">
      <FinancePageEnhanced userEmail={userEmail} />
    </div>
  );
}
