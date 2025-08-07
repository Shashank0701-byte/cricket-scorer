
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Rocket, Target } from 'lucide-react';
import { analyzeTeam, AnalyzeTeamOutput } from '@/ai/flows/analyze-team';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Skeleton } from '../ui/skeleton';

const postMatchData = {
  topScorers: [
    { name: 'V. Kohli', points: 120, role: 'Batsman' },
    { name: 'G. Maxwell', points: 95, role: 'All-Rounder' },
    { name: 'R. Sharma', points: 78, role: 'Batsman' },
    { name: 'J. Bumrah', points: 75, role: 'Bowler' },
  ],
  winningTeam: 'V. Kohli (C), G. Maxwell (VC), R. Sharma, J. Bumrah, H. Pandya, S. Smith, P. Cummins, A. Zampa, KL Rahul, M. Starc, S. Gill',
};

const userTeam = 'V. Kohli, S. Smith, R. Sharma, G. Maxwell, H. Pandya, P. Cummins, J. Bumrah, A. Zampa, KL Rahul, D. Warner';


export function PostMatchAnalysis() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeTeamOutput | null>(null);

  const handleAnalyzeClick = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await analyzeTeam({
        userTeam,
        matchAnalysis: `Top Scorers: ${postMatchData.topScorers.map(p => `${p.name} (${p.points} pts)`).join(', ')}. Winning Team: ${postMatchData.winningTeam}`,
      });
      setResult(response);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="animate-in fade-in-80 duration-500">
      <CardHeader>
        <CardTitle className="text-2xl font-headline flex items-center gap-2">
          <Rocket className="h-6 w-6 text-primary" />
          Post-Match Analysis
        </CardTitle>
        <CardDescription>
          Review top performers and get AI feedback on your team selection.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
             <Target className="h-5 w-5" />
             Top Fantasy Players
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {postMatchData.topScorers.map(player => (
              <div key={player.name} className="p-3 bg-muted/50 rounded-lg text-center">
                <p className="font-bold">{player.name}</p>
                <p className="text-sm text-primary font-semibold">{player.points} pts</p>
                <p className="text-xs text-muted-foreground">{player.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button onClick={handleAnalyzeClick} disabled={loading}>
            {loading ? 'Analyzing...' : 'Analyze My Team with AI'}
          </Button>
        </div>

        {loading && (
            <div className="space-y-4 pt-4">
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-20 w-full" />
            </div>
        )}

        {error && (
            <Alert variant="destructive">
                <AlertTitle>Analysis Failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {result && (
          <div className="pt-4 animate-in fade-in duration-300">
             <Alert variant="default" className="border-primary/40 bg-primary/5">
                <Lightbulb className="h-5 w-5 text-primary" />
                <AlertTitle className="font-headline text-primary">AI Feedback</AlertTitle>
                <AlertDescription className="text-foreground">
                  <p className="leading-relaxed whitespace-pre-wrap">{result.feedback}</p>
                </AlertDescription>
            </Alert>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
