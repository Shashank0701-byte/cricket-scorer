import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "../ui/separator";

interface ScoreCardProps {
    matchId: string;
}

export function ScoreCard({ matchId }: ScoreCardProps) {
    // Mock data for match ID 1
    const team1 = { name: "India", score: "193/2", overs: "20.0" };
    const team2 = { name: "Australia", score: "178/3", overs: "18.2" };
    const status = "Australia needs 15 runs in 10 balls to win.";

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="font-headline text-2xl">Live Score</CardTitle>
                <Badge variant="destructive" className="animate-pulse">LIVE</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                        <span className="font-bold text-lg">{team1.name}</span>
                        <div className="text-right">
                           <p className="font-bold text-lg">{team1.score}</p>
                           <p className="text-sm text-muted-foreground">Overs: {team1.overs}</p>
                        </div>
                    </div>
                     <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                        <span className="font-bold text-lg">{team2.name}</span>
                        <div className="text-right">
                           <p className="font-bold text-lg">{team2.score}</p>
                           <p className="text-sm text-muted-foreground">Overs: {team2.overs}</p>
                        </div>
                    </div>
                </div>

                <Separator />
                
                <div>
                  <h4 className="font-semibold mb-2">Key Performers</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                          <p className="font-medium">Virat Kohli (IND)</p>
                          <p className="text-muted-foreground">98* (55 balls)</p>
                      </div>
                      <div>
                          <p className="font-medium">Pat Cummins (AUS)</p>
                          <p className="text-muted-foreground">1/25 (4 overs)</p>
                      </div>
                  </div>
                </div>

                <div className="mt-4 text-center font-semibold text-primary p-3 bg-primary/10 rounded-md">
                    {status}
                </div>
            </CardContent>
        </Card>
    );
}
