
'use client';

import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "../ui/button";
import { Info, MinusCircle, PlusCircle } from "lucide-react";
import { useState } from "react";
import { PlayerStatsDialog } from "./PlayerStatsDialog";

export type Player = { 
    name: string; 
    role: string; 
    points: number; 
    team: string; 
    avatar: string; 
    selected: boolean 
};

const teamPlayers: Player[] = [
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
    const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handlePlayerClick = (player: Player) => {
        setSelectedPlayer(player);
        setIsDialogOpen(true);
    };

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">My Team</CardTitle>
                    <CardDescription>Review and manage your selected players. Click a player to view stats.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {teamPlayers.map(player => (
                            <div 
                                key={player.name}
                                className="relative group text-center border rounded-lg p-2 transition-all hover:shadow-md hover:scale-105 cursor-pointer"
                                onClick={() => handlePlayerClick(player)}
                            >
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
                                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg p-2">
                                     <Button size="sm" variant="ghost" className="text-white hover:bg-white/20 h-auto p-1 mb-1">
                                         <Info className="w-5 h-5" />
                                         <span className="ml-1 font-bold">View Stats</span>
                                     </Button>
                                     {player.selected ? (
                                        <Button size="sm" variant="destructive" className="w-full text-xs h-auto p-1" onClick={(e) => { e.stopPropagation(); /* handle remove */}}>
                                            <MinusCircle className="w-3 h-3 mr-1" />Remove
                                        </Button>
                                     ) : (
                                        <Button size="sm" variant="default" className="w-full text-xs h-auto p-1" onClick={(e) => { e.stopPropagation(); /* handle add */}}>
                                            <PlusCircle className="w-3 h-3 mr-1" />Add
                                        </Button>
                                     )}
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
            <PlayerStatsDialog
                player={selectedPlayer}
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
            />
        </>
    );
}
