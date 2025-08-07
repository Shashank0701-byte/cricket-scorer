'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useState } from 'react';
import { suggestTeamComposition, type SuggestTeamCompositionOutput } from '@/ai/flows/suggest-team-composition';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Terminal } from 'lucide-react';
import { Separator } from '../ui/separator';

const suggestTeamSchema = z.object({
  contestRules: z.string().min(10, 'Please provide more detailed contest rules.'),
  matchDetails: z.string().min(10, 'Please provide more detailed match details.'),
  userPreferences: z.string().min(10, 'Please describe your preferences in more detail.'),
});

type SuggestTeamFormValues = z.infer<typeof suggestTeamSchema>;

export function SuggestTeamForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SuggestTeamCompositionOutput | null>(null);

  const form = useForm<SuggestTeamFormValues>({
    resolver: zodResolver(suggestTeamSchema),
    defaultValues: {
      contestRules: 'Select 11 players. Max 7 from one team. Player types: 1-4 Wicket-Keepers, 3-6 Batsmen, 1-4 All-Rounders, 3-6 Bowlers.',
      matchDetails: 'IND vs AUS at Wankhede Stadium, Mumbai. Pitch is batting-friendly with some help for spinners in the second innings. Weather is clear.',
      userPreferences: 'Balanced risk. I prefer in-form batsmen and death-over specialists for bowling.',
    },
  });

  const onSubmit = async (data: SuggestTeamFormValues) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await suggestTeamComposition(data);
      setResult(response);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Provide Details</CardTitle>
          <CardDescription>The more details you provide, the better the suggestion.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="contestRules"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contest Rules</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the contest rules..." {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="matchDetails"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Match Details</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the match details (teams, venue, pitch report)..." {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="userPreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Preferences</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe your risk appetite or preferred player types..." {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading}>
                {loading ? 'Thinking...' : 'Get Suggestion'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {error && (
         <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {result && (
        <div className="space-y-8 animate-in fade-in duration-500">
            <Separator />
            <Card className="bg-green-50 dark:bg-green-900/20 border-primary/50">
                <CardHeader>
                    <CardTitle className="text-primary">Suggested Team Composition</CardTitle>
                </CardHeader>
                <CardContent>
                    <pre className="whitespace-pre-wrap font-sans text-sm">{result.suggestedTeam}</pre>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>AI Reasoning</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{result.reasoning}</p>
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
