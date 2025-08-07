import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "../ui/button";
import { MinusCircle, PlusCircle } from "lucide-react";

const teamPlayers = [
    { name: 'V. Kohli', role: 'Batsman', points: 120, team: 'IND', avatar: 'https://placehold.co/80x80/1E90FF/FFFFFF', selected: true },
    { name: 'S. Smith', role: 'Batsman', points: 45, team: 'AUS', avatar: 'https://placehold.co/80x80/FFD700/000000', selected: true },
    { name: 'R. Sharma', role: 'Batsman', points: 78, team: 'IND', avatar: 'https://placehold.co/80x80/1E90FF/FFFFFF', selected: true },
    { name: 'G. Maxwell', role: 'All-Rounder', points: 95, team: 'AUS', avatar: 'https://placehold.co/80x80/FFD700/000000', selected: true },
    { name: 'H. Pandya', role: 'All-Rounder', points: 60, team: 'IND', avatar: 'https://placehold.co/80x80/1E90FF/FFFFFF', selected: true },
    { name: 'P. Cummins', role: 'Bowler', points: 50, team: 'AUS', avatar: 'https://placehold.co/80x80/FFD700/000000', selected: true },
    { name: 'J. Bumrah', role: 'Bowler', points: 75, team: 'IND', avatar: 'https://placehold.co/80x80/1E90FF/FFFFFF', selected: true },
    { name: 'A. Zampa', role: 'Bowler', points: 25, team: 'AUS', avatar: 'https://placehold.co/80x80/FFD700/000000', selected: true },
    { name: 'KL Rahul', role: 'WK-Batsman', points: 33, team: 'IND', avatar: 'https://placehold.co/80x80/1E90FF/FFFFFF', selected: true },
    { name: 'D. Warner', role: 'Batsman', points: 12, team: 'AUS', avatar: 'https://placehold.co/80x80/FFD700/000000', selected: false },
];

export function TeamDisplay() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">My Team</CardTitle>
                <CardDescription>Review and manage your selected players.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {teamPlayers.map(player => (
                        <div key={player.name} className="relative group text-center border rounded-lg p-2 transition-all hover:shadow-md hover:scale-105">
                             <div className="absolute top-1 right-1">
                                <Badge variant={player.team === 'IND' ? 'default' : 'secondary'} className="text-xs">{player.team}</Badge>
                             </div>
                             <Image
                                src={player.avatar}
                                alt={player.name}
                                width={60}
                                height={60}
                                className="rounded-full mx-auto mb-2"
                                data-ai-hint="player portrait"
                             />
                             <p className="font-bold text-sm truncate">{player.name}</p>
                             <p className="text-xs text-muted-foreground">{player.role}</p>
                             <p className="text-xs font-semibold text-primary">{player.points} pts</p>
                             <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                                 {player.selected ? (
                                    <Button size="sm" variant="destructive"><MinusCircle className="w-4 h-4 mr-1" />Remove</Button>
                                 ) : (
                                    <Button size="sm" variant="default"><PlusCircle className="w-4 h-4 mr-1" />Add</Button>
                                 )}
                             </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
