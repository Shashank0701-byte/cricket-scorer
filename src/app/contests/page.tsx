'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ContestCard } from '@/components/dashboard/ContestCard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ListFilter } from 'lucide-react';
import { Card } from '@/components/ui/card';

const allContests = [
    { id: 'c1', name: 'Mega Contest - IND vs AUS', prizePool: 10000000, entryFee: 49, matchId: '1', tags: ['Mega'] },
    { id: 'c2', name: 'Head-to-Head - IND vs AUS', prizePool: 100, entryFee: 55, matchId: '1', tags: ['H2H'] },
    { id: 'c4', name: 'Grand League - PAK vs NZ', prizePool: 5000000, entryFee: 39, matchId: '3', tags: ['Mega'] },
    { id: 'c5', name: 'Mini Contest - PAK vs NZ', prizePool: 10000, entryFee: 125, matchId: '3', tags: ['Mini'] },
    { id: 'c3', name: 'Winner Takes All - ENG vs SA', prizePool: 5000, entryFee: 2500, matchId: '2', tags: ['High Roller'] },
    { id: 'c6', name: 'Practice Contest - ENG vs SA', prizePool: 0, entryFee: 0, matchId: '2', tags: ['Practice'] },
    { id: 'c7', name: 'The Finisher - IND vs AUS', prizePool: 50000, entryFee: 100, matchId: '1', tags: ['Mini'] },
    { id: 'c8', name: 'High Roller - PAK vs NZ', prizePool: 200000, entryFee: 500, matchId: '3', tags: ['High Roller'] },
];

const tags = ['Mega', 'H2H', 'Mini', 'High Roller', 'Practice'];

export default function ContestsPage() {
    const [prizeFilter, setPrizeFilter] = useState('all');
    const [feeFilter, setFeeFilter] = useState('all');
    const [selectedTag, setSelectedTag] = useState<string | null>(null);

    const filteredContests = allContests.filter(contest => {
        const prizeCondition = 
            prizeFilter === 'all' ||
            (prizeFilter === 'low' && contest.prizePool <= 10000) ||
            (prizeFilter === 'medium' && contest.prizePool > 10000 && contest.prizePool <= 100000) ||
            (prizeFilter === 'high' && contest.prizePool > 100000);
        
        const feeCondition =
            feeFilter === 'all' ||
            (feeFilter === 'low' && contest.entryFee <= 50) ||
            (feeFilter === 'medium' && contest.entryFee > 50 && contest.entryFee <= 200) ||
            (feeFilter === 'high' && contest.entryFee > 200);

        const tagCondition = !selectedTag || contest.tags.includes(selectedTag);

        return prizeCondition && feeCondition && tagCondition;
    });

    const formatPrizePool = (amount: number) => {
        if (amount >= 10000000) return `₹${amount / 10000000} Crore`;
        if (amount >= 100000) return `₹${amount / 100000} Lakh`;
        return `₹${amount.toLocaleString()}`;
    }

    const formatEntryFee = (amount: number) => {
        if (amount === 0) return 'Free';
        return `₹${amount}`;
    }


  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
        <h1 className="text-4xl font-bold font-headline text-gray-800 dark:text-gray-200">
          Explore Contests
        </h1>
        <Link href="/contests/create">
          <Button>Create Your Own Contest</Button>
        </Link>
      </div>
      
      <Card className="mb-8 p-4 bg-muted/50">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex items-center gap-2 font-semibold">
              <ListFilter className="h-5 w-5"/>
              <span>Filters:</span>
          </div>
          <Select value={prizeFilter} onValueChange={setPrizeFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Prize Pool" />
              </SelectTrigger>
              <SelectContent>
                  <SelectItem value="all">All Prize Pools</SelectItem>
                  <SelectItem value="low">Low (Up to ₹10,000)</SelectItem>
                  <SelectItem value="medium">Medium (₹10k - ₹1L)</SelectItem>
                  <SelectItem value="high">High (Over ₹1L)</SelectItem>
              </SelectContent>
          </Select>
          <Select value={feeFilter} onValueChange={setFeeFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Entry Fee" />
              </SelectTrigger>
              <SelectContent>
                  <SelectItem value="all">All Entry Fees</SelectItem>
                  <SelectItem value="low">Low (Up to ₹50)</SelectItem>
                  <SelectItem value="medium">Medium (₹51 - ₹200)</SelectItem>
                  <SelectItem value="high">High (Over ₹200)</SelectItem>
              </SelectContent>
          </Select>
          <div className="flex items-center gap-2 flex-wrap">
            {tags.map(tag => (
                <Badge
                    key={tag}
                    variant={selectedTag === tag ? 'default' : 'secondary'}
                    onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                    className="cursor-pointer transition-all hover:bg-primary/80"
                >
                    {tag}
                </Badge>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredContests.map((contest) => (
          <ContestCard 
            key={contest.id} 
            contest={{
              ...contest,
              prizePool: formatPrizePool(contest.prizePool),
              entryFee: formatEntryFee(contest.entryFee),
            }} 
          />
        ))}
      </div>
       {filteredContests.length === 0 && (
          <div className="text-center py-10 border-2 border-dashed rounded-lg col-span-full">
            <p className="text-muted-foreground">No contests match your filters.</p>
            <Button variant="link" onClick={() => { setPrizeFilter('all'); setFeeFilter('all'); setSelectedTag(null);}}>
                Clear Filters
            </Button>
          </div>
       )}
    </div>
  );
}
