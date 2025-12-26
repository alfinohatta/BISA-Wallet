'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import {
  BrainCircuit,
  Lightbulb,
  TrendingUp,
  User,
  LoaderCircle,
  AlertTriangle,
} from 'lucide-react';

import { getTradeSimulation, type SimulationState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Label } from './ui/label';

const initialState: SimulationState = {
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full">
      {pending ? (
        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <BrainCircuit className="mr-2 h-4 w-4" />
      )}
      Simulate Trade
    </Button>
  );
}

export default function TradeSimulator() {
  const [state, formAction] = useFormState(getTradeSimulation, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (!state.success && state.error) {
      toast({
        variant: 'destructive',
        title: 'Simulation Error',
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <Card className="w-full">
      <form action={formAction}>
        <CardContent className="space-y-6 pt-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="userProfile" className="flex items-center gap-2 font-headline text-lg">
                <User className="h-5 w-5" />
                Simulated User Profile
              </Label>
              <Textarea
                id="userProfile"
                name="userProfile"
                placeholder="e.g., A young Indonesian professional in Jakarta, new to NFTs, looking for long-term growth with moderate risk. Interested in digital art from local artists."
                className="min-h-[150px]"
                aria-describedby="userProfile-error"
              />
              {state.fieldErrors?.userProfile && (
                <p id="userProfile-error" className="text-sm text-destructive">{state.fieldErrors.userProfile[0]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="marketTrends" className="flex items-center gap-2 font-headline text-lg">
                <TrendingUp className="h-5 w-5" />
                Current Market Trends
              </Label>
              <Textarea
                id="marketTrends"
                name="marketTrends"
                placeholder="e.g., The 'Ghozali Everyday' collection is seeing a resurgence. Blue-chip NFTs are stable. Generative art projects on the Tezos blockchain are gaining traction in Southeast Asia."
                className="min-h-[150px]"
                aria-describedby="marketTrends-error"
              />
              {state.fieldErrors?.marketTrends && (
                <p id="marketTrends-error" className="text-sm text-destructive">{state.fieldErrors.marketTrends[0]}</p>
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col items-start gap-4">
          <SubmitButton />
        </CardFooter>
      </form>

      {state.success && state.result && (
        <div className="px-6 pb-6 pt-0">
            <Card className="bg-background/50">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl flex items-center gap-2">
                        <BrainCircuit className="h-6 w-6 text-primary" />
                        AI Trade Recommendation
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="font-headline text-lg mb-2 flex items-center gap-2"><TrendingUp className="h-5 w-5" />Recommended Trade</h3>
                        <p className="text-foreground">{state.result.tradeRecommendation}</p>
                    </div>
                    <div>
                        <h3 className="font-headline text-lg mb-2 flex items-center gap-2"><Lightbulb className="h-5 w-5" />Reasoning</h3>
                        <p className="text-muted-foreground">{state.result.reasoning}</p>
                    </div>
                    <div>
                        <h3 className="font-headline text-lg mb-2">Confidence Level</h3>
                        <div className="flex items-center gap-4">
                        <Progress value={state.result.confidenceLevel * 100} className="w-full" />
                        <span className="font-mono text-lg font-bold text-primary">
                            {(state.result.confidenceLevel * 100).toFixed(0)}%
                        </span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      )}
      {!state.success && state.error && (
         <div className="px-6 pb-6 pt-0">
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Simulation Failed</AlertTitle>
                <AlertDescription>
                    {state.error}
                </AlertDescription>
            </Alert>
         </div>
      )}

    </Card>
  );
}
