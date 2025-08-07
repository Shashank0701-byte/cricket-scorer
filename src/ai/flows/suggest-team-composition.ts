'use server';

/**
 * @fileOverview An AI agent for suggesting team compositions for cricket contests.
 *
 * - suggestTeamComposition - A function that suggests a team composition based on user input.
 * - SuggestTeamCompositionInput - The input type for the suggestTeamComposition function.
 * - SuggestTeamCompositionOutput - The return type for the suggestTeamComposition function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTeamCompositionInputSchema = z.object({
  contestRules: z
    .string()
    .describe('The rules of the contest, including player selection limits.'),
  matchDetails: z
    .string()
    .describe('Details about the match, including teams and playing conditions.'),
  userPreferences: z
    .string()
    .describe('The user preferences, like risk tolerance or preferred player types.'),
});
export type SuggestTeamCompositionInput = z.infer<typeof SuggestTeamCompositionInputSchema>;

const SuggestTeamCompositionOutputSchema = z.object({
  suggestedTeam: z
    .string()
    .describe('A suggested team composition based on the input parameters.'),
  reasoning: z
    .string()
    .describe('The AI reasoning behind the suggested team composition.'),
});
export type SuggestTeamCompositionOutput = z.infer<typeof SuggestTeamCompositionOutputSchema>;

export async function suggestTeamComposition(
  input: SuggestTeamCompositionInput
): Promise<SuggestTeamCompositionOutput> {
  return suggestTeamCompositionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTeamCompositionPrompt',
  input: {schema: SuggestTeamCompositionInputSchema},
  output: {schema: SuggestTeamCompositionOutputSchema},
  prompt: `You are an expert cricket analyst specializing in Dream11 contests. Based on the provided contest rules, match details, and user preferences, you will provide a suggested team composition and explain your reasoning.

Contest Rules: {{{contestRules}}}
Match Details: {{{matchDetails}}}
User Preferences: {{{userPreferences}}}

Suggested Team Composition:
Reasoning:`,
});

const suggestTeamCompositionFlow = ai.defineFlow(
  {
    name: 'suggestTeamCompositionFlow',
    inputSchema: SuggestTeamCompositionInputSchema,
    outputSchema: SuggestTeamCompositionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
