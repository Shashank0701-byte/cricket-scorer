import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, Award } from "lucide-react";
import { CricketBatBallIcon } from "../icons/CricketBatBall";

const updates = [
    { type: 'wicket', text: 'WICKET! S. Smith c Sharma b Bumrah 45 (32).', time: '17.5 overs' },
    { type: 'milestone', text: 'MILESTONE! V. Kohli reaches his half-century!', time: '15.2 overs' },
    { type: 'boundary', text: 'FOUR! V. Kohli hits a beautiful cover drive.', time: '15.1 overs' },
    { type: 'boundary', text: 'SIX! G. Maxwell sends it into the stands!', time: '14.4 overs' },
    { type: 'wicket', text: 'WICKET! D. Warner lbw b Chahal 12 (10).', time: '10.3 overs' },
];

const iconMap = {
    wicket: <CricketBatBallIcon className="h-5 w-5 text-red-500" />,
    milestone: <Award className="h-5 w-5 text-yellow-500" />,
    boundary: <CricketBatBallIcon className="h-5 w-5 text-green-500" />,
};

export function MatchUpdatesFeed() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Live Updates
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {updates.map((update, index) => (
                        <div key={index} className="flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2 duration-500" style={{ animationDelay: `${index * 100}ms`}}>
                            <div className="mt-1">
                                {iconMap[update.type as keyof typeof iconMap]}
                            </div>
                            <div>
                                <p className="text-sm font-medium">{update.text}</p>
                                <p className="text-xs text-muted-foreground">{update.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
