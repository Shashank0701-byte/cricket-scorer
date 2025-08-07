import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy } from 'lucide-react';

type Contest = {
  id: string;
  name: string;
  prizePool: string;
  entryFee: string;
  matchId: string;
  tags?: string[];
};

interface ContestCardProps {
  contest: Contest;
}

export function ContestCard({ contest }: ContestCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg font-headline">{contest.name}</CardTitle>
          <Trophy className="h-6 w-6 text-yellow-500" />
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex justify-between items-center text-sm">
          <span className="text-muted-foreground">Prize Pool</span>
          <span className="font-bold text-primary">{contest.prizePool}</span>
        </div>
        <div className="flex justify-between items-center text-sm mt-2">
          <span className="text-muted-foreground">Entry</span>
          <span className="font-bold"> {contest.entryFee}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/match/${contest.matchId}`} className="w-full">
          <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            Enter Contest
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
