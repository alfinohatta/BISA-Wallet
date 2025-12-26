'use server';

/**
 * @fileOverview Simulates optimal NFT trades for Indonesian users based on their profile and market trends.
 *
 * - simulateOptimalTrades - A function that simulates optimal NFT trades.
 * - SimulateOptimalTradesInput - The input type for the simulateOptimalTrades function.
 * - SimulateOptimalTradesOutput - The return type for the simulateOptimalTrades function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimulateOptimalTradesInputSchema = z.object({
  userProfile: z
    .string()
    .describe('The profile of the Indonesian user, including their investment preferences and risk tolerance.'),
  marketTrends: z
    .string()
    .describe('Current NFT market trends and data, including popular collections and price fluctuations.'),
});
export type SimulateOptimalTradesInput = z.infer<typeof SimulateOptimalTradesInputSchema>;

const SimulateOptimalTradesOutputSchema = z.object({
  tradeRecommendation: z.string().describe('A recommendation for an optimal NFT trade based on the user profile and market trends.'),
  reasoning: z.string().describe('The AI reasoning behind the trade recommendation.'),
  confidenceLevel: z
    .number()
    .describe('A confidence level (0-1) indicating the AI confidence in the trade recommendation.'),
});
export type SimulateOptimalTradesOutput = z.infer<typeof SimulateOptimalTradesOutputSchema>;

export async function simulateOptimalTrades(input: SimulateOptimalTradesInput): Promise<SimulateOptimalTradesOutput> {
  return simulateOptimalTradesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'simulateOptimalTradesPrompt',
  input: {schema: SimulateOptimalTradesInputSchema},
  output: {schema: SimulateOptimalTradesOutputSchema},
  prompt: `You are an AI assistant specializing in NFT trading simulations for Indonesian users.

  Based on the user's profile and current market trends, provide a trade recommendation, the reasoning behind it, and a confidence level.

  User Profile: {{{userProfile}}}
  Market Trends: {{{marketTrends}}}

  Format your response as a JSON object with the following keys:
  - tradeRecommendation: A recommendation for an optimal NFT trade.
  - reasoning: The AI reasoning behind the trade recommendation.
  - confidenceLevel: A confidence level (0-1) indicating the AI confidence in the trade recommendation.`,
});

const simulateOptimalTradesFlow = ai.defineFlow(
  {
    name: 'simulateOptimalTradesFlow',
    inputSchema: SimulateOptimalTradesInputSchema,
    outputSchema: SimulateOptimalTradesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
