
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import type { Player } from './TeamDisplay';
import {
  ChartContainer,
  ChartConfig,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

interface PlayerStatsDialogProps {
  player: Player | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const playerStats = {
  recentForm: [45, 12, 78, 5, 66],
  fantasyPointsHistory: [
    { match: 'vs AUS', points: 120 },
    { match: 'vs ENG', points: 85 },
    { match: 'vs SA', points: 95 },
    { match: 'vs NZ', points: 110 },
    { match: 'vs PAK', points: 75 },
  ],
  battingAverage: 52.5,
  bowlingAverage: null, // N/A for pure batsmen
  strikeRate: 138.7,
};

const chartConfig = {
    points: {
      label: 'Fantasy Points',
      color: 'hsl(var(--primary))',
    },
} satisfies ChartConfig;

export function PlayerStatsDialog({ player, open, onOpenChange }: PlayerStatsDialogProps) {
  if (!player) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <div className="flex items-center space-x-4">
            <Avatar className="h-20 w-20 border-2 border-primary">
              <AvatarImage src={player.avatar} alt={player.name} data-ai-hint="player portrait" />
              <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle className="text-3xl font-headline">{player.name}</DialogTitle>
              <DialogDescription className="text-base">
                {player.role} | <Badge variant={player.team === 'IND' ? 'default' : 'secondary'}>{player.team}</Badge>
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="py-4 space-y-6">
            <Separator />
            <div>
                <h3 className="text-lg font-semibold mb-2 font-headline">Performance Stats</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-sm text-muted-foreground">Recent Form (Last 5)</p>
                        <p className="text-lg font-bold">{playerStats.recentForm.join(', ')}</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-sm text-muted-foreground">Batting Avg</p>
                        <p className="text-lg font-bold">{playerStats.battingAverage}</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-sm text-muted-foreground">Strike Rate</p>
                        <p className="text-lg font-bold">{playerStats.strikeRate}</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-sm text-muted-foreground">Fantasy Pts (Current)</p>
                        <p className="text-lg font-bold text-primary">{player.points}</p>
                    </div>
                </div>
            </div>
            
            <div>
                <h3 className="text-lg font-semibold mb-2 font-headline">Fantasy Points History</h3>
                 <ChartContainer config={chartConfig} className="h-[250px] w-full">
                    <BarChart accessibilityLayer data={playerStats.fantasyPointsHistory}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="match"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                        />
                        <YAxis
                            tickLine={false}
                            axisLine={false}
                            tickMargin={10}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Bar dataKey="points" fill="var(--color-points)" radius={4} />
                    </BarChart>
                </ChartContainer>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
