'use server';

/**
 * @fileOverview An AI agent for analyzing a user's fantasy cricket team after a match.
 *
 * - analyzeTeam - A function that provides feedback on a user's team based on post-match analysis.
 * - AnalyzeTeamInput - The input type for the analyzeTeam function.
 * - AnalyzeTeamOutput - The return type for the analyzeTeam function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeTeamInputSchema = z.object({
  userTeam: z
    .string()
    .describe(
      'A comma-separated list of the players on the user\'s fantasy team.'
    ),
  matchAnalysis: z
    .string()
    .describe(
      'A summary of the match outcome, including top-performing players and the winning fantasy team composition.'
    ),
});
export type AnalyzeTeamInput = z.infer<typeof AnalyzeTeamInputSchema>;

const AnalyzeTeamOutputSchema = z.object({
  feedback: z
    .string()
    .describe(
      'Constructive feedback on the user\'s team selection, highlighting strengths, weaknesses, and potential improvements.'
    ),
});
export type AnalyzeTeamOutput = z.infer<typeof AnalyzeTeamOutputSchema>;

export async function analyzeTeam(
  input: AnalyzeTeamInput
): Promise<AnalyzeTeamOutput> {
  return analyzeTeamFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeTeamPrompt',
  input: {schema: AnalyzeTeamInputSchema},
  output: {schema: AnalyzeTeamOutputSchema},
  prompt: `You are a fantasy cricket expert providing post-match analysis. Your task is to give feedback on a user's submitted team based on the actual match results.

Analyze the user's team in relation to the provided match analysis, which includes top performers and the ideal "winning" team.

Provide constructive feedback addressing the following:
- What were the strengths of the user's team? (e.g., selected a top-performing player)
- What were the weaknesses? (e.g., missed out on a key player, had too many underperforming players)
- What could they have done differently to improve their score? (e.g., alternative captain/vice-captain choice, different player combination)

User's Team:
{{{userTeam}}}

Post-Match Analysis:
{{{matchAnalysis}}}
`,
});

const analyzeTeamFlow = ai.defineFlow(
  {
    name: 'analyzeTeamFlow',
    inputSchema: AnalyzeTeamInputSchema,
    outputSchema: AnalyzeTeamOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
