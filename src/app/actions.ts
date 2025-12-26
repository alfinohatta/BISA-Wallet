
'use server';

import { z } from 'zod';
import {
  simulateOptimalTrades,
  type SimulateOptimalTradesOutput,
} from '@/ai/flows/simulate-optimal-trades';

const formSchema = z.object({
  userProfile: z
    .string()
    .min(20, { message: 'User profile must be at least 20 characters.' })
    .max(500, { message: 'User profile must be 500 characters or less.' }),
  marketTrends: z
    .string()
    .min(20, { message: 'Market trends must be at least 20 characters.' })
    .max(500, { message: 'Market trends must be 500 characters or less.' }),
});

export type SimulationState = {
  result?: SimulateOptimalTradesOutput;
  error?: string;
  fieldErrors?: {
    userProfile?: string[];
    marketTrends?: string[];
  };
  success: boolean;
};

export async function getTradeSimulation(
  prevState: SimulationState,
  formData: FormData
): Promise<SimulationState> {
  const validatedFields = formSchema.safeParse({
    userProfile: formData.get('userProfile'),
    marketTrends: formData.get('marketTrends'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      fieldErrors: validatedFields.error.flatten().fieldErrors,
      error: 'Please check your inputs.',
    };
  }

  try {
    const result = await simulateOptimalTrades(validatedFields.data);
    return { result, success: true };
  } catch (e) {
    console.error(e);
    return { success: false, error: 'Failed to run simulation. Please try again later.' };
  }
}
