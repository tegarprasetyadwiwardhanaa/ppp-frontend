import { NotesPageEnhanced } from "./notes-page-enhanced";

interface NotesPageProps {
  userEmail: string;
  onNavigate: (page: string) => void;
}

export function NotesPage({ userEmail, onNavigate }: NotesPageProps) {
  return (
    <div className="w-full">
      <NotesPageEnhanced
        userEmail={userEmail}
        onNavigate={onNavigate}
      />
    </div>
  );
}
