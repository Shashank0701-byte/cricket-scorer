import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ContestCard } from '@/components/dashboard/ContestCard';

const allContests = [
    { id: 'c1', name: 'Mega Contest - IND vs AUS', prizePool: '₹1 Crore', entryFee: '₹49', matchId: '1' },
    { id: 'c2', name: 'Head-to-Head - IND vs AUS', prizePool: '₹100', entryFee: '₹55', matchId: '1' },
    { id: 'c4', name: 'Grand League - PAK vs NZ', prizePool: '₹50 Lakh', entryFee: '₹39', matchId: '3' },
    { id: 'c5', name: 'Mini Contest - PAK vs NZ', prizePool: '₹10,000', entryFee: '₹125', matchId: '3' },
    { id: 'c3', name: 'Winner Takes All - ENG vs SA', prizePool: '₹5000', entryFee: '₹2500', matchId: '2' },
    { id: 'c6', name: 'Practice Contest - ENG vs SA', prizePool: '₹0', entryFee: 'Free', matchId: '2' },
];

export default function ContestsPage() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold font-headline text-gray-800 dark:text-gray-200">
          Explore Contests
        </h1>
        <Link href="/contests/create">
          <Button>Create Your Own Contest</Button>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {allContests.map((contest) => (
          <ContestCard key={contest.id} contest={contest} />
        ))}
      </div>
    </div>
  );
}
