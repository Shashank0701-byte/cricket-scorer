import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowDown, ArrowUp, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

const leaderboardData = [
    { rank: 1, user: 'CricketFan1', points: 789.5, change: 'up' },
    { rank: 2, user: 'You', points: 785.0, change: null },
    { rank: 3, user: 'Winner_takes_all', points: 770.0, change: 'down' },
    { rank: 4, user: 'TeamMaster', points: 765.5, change: null },
    { rank: 5, user: 'CaptainCool', points: 750.0, change: 'up' },
];

export function Leaderboard() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-500" />
                    Leaderboard
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[50px]">Rank</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead className="text-right">Points</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {leaderboardData.map((entry) => (
                            <TableRow key={entry.rank} className={cn(entry.user === 'You' && 'bg-primary/10 hover:bg-primary/20')}>
                                <TableCell className="font-bold">
                                    <div className="flex items-center gap-1">
                                        {entry.rank}
                                        {entry.change === 'up' && <ArrowUp className="h-4 w-4 text-green-500 animate-pulse" />}
                                        {entry.change === 'down' && <ArrowDown className="h-4 w-4 text-red-500 animate-pulse" />}
                                    </div>
                                </TableCell>
                                <TableCell>{entry.user}</TableCell>
                                <TableCell className="text-right font-semibold">{entry.points.toFixed(1)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
