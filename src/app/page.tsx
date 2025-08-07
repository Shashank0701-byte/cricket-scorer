import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LiveMatchCard } from '@/components/dashboard/LiveMatchCard';
import { ContestCard } from '@/components/dashboard/ContestCard';
import { ArrowRight } from 'lucide-react';

const liveMatches = [
  {
    id: '1',
    team1: { name: 'India', shortName: 'IND', logo: 'https://placehold.co/40x40/FF9933/FFFFFF.png' },
    team2: { name: 'Australia', shortName: 'AUS', logo: 'https://placehold.co/40x40/00008B/FFD700.png' },
    score: 'IND 178/3 (18.2)',
    status: 'India needs 15 runs in 10 balls.',
    isLive: true,
  },
  {
    id: '2',
    team1: { name: 'England', shortName: 'ENG', logo: 'https://placehold.co/40x40/CF142B/FFFFFF.png' },
    team2: { name: 'South Africa', shortName: 'SA', logo: 'https://placehold.co/40x40/007A4D/FFB612.png' },
    score: 'ENG 205/5 (20.0) | SA 180/7 (20.0)',
    status: 'England won by 25 runs.',
    isLive: false,
  },
];

const myContests = [
  {
    id: 'c1',
    name: 'Mega Contest - IND vs AUS',
    prizePool: '₹1 Crore',
    entryFee: '₹49',
    matchId: '1',
  },
  {
    id: 'c2',
    name: 'Head-to-Head - IND vs AUS',
    prizePool: '₹100',
    entryFee: '₹55',
    matchId: '1',
  },
  {
    id: 'c3',
    name: 'Winner Takes All - ENG vs SA',
    prizePool: '₹5000',
    entryFee: '₹2500',
    matchId: '2',
  },
];

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div className="mb-4 sm:mb-0">
          <h1 className="text-4xl font-bold font-headline text-gray-800 dark:text-gray-200">
            Welcome, Player!
          </h1>
          <p className="text-muted-foreground mt-1">
            Your fantasy cricket dashboard is ready.
          </p>
        </div>
        <div className="flex gap-2">
           <Link href="/suggest-team">
            <Button variant="outline">
              AI Suggest Team
            </Button>
          </Link>
          <Link href="/contests/create">
            <Button>
              Create Contest <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold font-headline text-primary mb-4">
          Live & Recent Matches
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {liveMatches.map((match) => (
            <LiveMatchCard key={match.id} match={match} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold font-headline text-primary mb-4">
          My Contests
        </h2>
        {myContests.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myContests.map((contest) => (
              <ContestCard key={contest.id} contest={contest} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">You haven't joined any contests yet.</p>
            <Link href="/contests" className="mt-4 inline-block">
              <Button>Explore Contests</Button>
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
