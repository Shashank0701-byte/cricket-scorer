import { SuggestTeamForm } from '@/components/suggest-team/SuggestTeamForm';

export default function SuggestTeamPage() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-yellow-500">
            AI Team Suggester
          </h1>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Leverage our expert AI to build a winning fantasy team. Provide contest rules, match details, and your preferences to get a data-driven team composition.
          </p>
        </div>
        <SuggestTeamForm />
      </div>
    </div>
  );
}
