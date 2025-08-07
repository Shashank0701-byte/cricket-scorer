import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Swords } from 'lucide-react';

type Team = {
  name: string;
  shortName: string;
  logo: string;
};

type Match = {
  id: string;
  team1: Team;
  team2: Team;
  score: string;
  status: string;
  isLive: boolean;
};

interface LiveMatchCardProps {
  match: Match;
}

export function LiveMatchCard({ match }: LiveMatchCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <CardHeader className="flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
           <Image src={match.team1.logo} alt={match.team1.name} width={24} height={24} data-ai-hint="country flag" />
           <span className="font-bold">{match.team1.shortName}</span>
           <Swords className="h-4 w-4 text-muted-foreground" />
           <span className="font-bold">{match.team2.shortName}</span>
           <Image src={match.team2.logo} alt={match.team2.name} width={24} height={24} data-ai-hint="country flag" />
        </div>
        {match.isLive && <Badge variant="destructive" className="animate-pulse">LIVE</Badge>}
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{match.score}</p>
        <p className="text-xs text-muted-foreground mt-1">{match.status}</p>
      </CardContent>
      <CardFooter>
        <Link href={`/match/${match.id}`} className="w-full">
          <Button variant="outline" className="w-full">
            View Match
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
