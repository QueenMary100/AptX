'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Smile, Frown, Meh, Send } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const moods = [
  { mood: 'Happy', icon: Smile, color: 'text-green-500', bgColor: 'bg-green-100 dark:bg-green-900/50' },
  { mood: 'Neutral', icon: Meh, color: 'text-yellow-500', bgColor: 'bg-yellow-100 dark:bg-yellow-900/50' },
  { mood: 'Anxious', icon: Frown, color: 'text-blue-500', bgColor: 'bg-blue-100 dark:bg-blue-900/50' },
  { mood: 'Sad', icon: Frown, color: 'text-red-500', bgColor: 'bg-red-100 dark:bg-red-900/50' },
];

export default function DailyCheckinPage() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = () => {
    if (!selectedMood) {
        toast({
            variant: "destructive",
            title: "Uh oh!",
            description: "Please select a mood before submitting.",
        });
        return;
    }
    // In a real app, you would save this to a database
    console.log(`Mood submitted: ${selectedMood}`);
    toast({
        title: "Check-in Complete!",
        description: `Thank you for sharing your mood today.`,
    });
    router.push('/student');
  };

  return (
    <>
      <h1 className="text-lg font-semibold md:text-2xl font-headline">
        Daily Check-in
      </h1>
      <div className="flex-1 flex items-center justify-center">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">How are you feeling today, Alex?</CardTitle>
            <CardDescription>
              Select one of the emotions below to let us know.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
              {moods.map(({ mood, icon: Icon, color, bgColor }) => (
                <button
                  key={mood}
                  onClick={() => setSelectedMood(mood)}
                  className={cn(
                    'flex flex-col items-center gap-4 p-6 rounded-lg border-2 transition-all',
                    selectedMood === mood
                      ? 'border-primary ring-4 ring-primary/50'
                      : 'border-transparent hover:border-primary/50',
                    bgColor
                  )}
                >
                  <Icon className={cn('w-20 h-20', color)} strokeWidth={1.5} />
                  <span className="text-xl font-semibold">{mood}</span>
                </button>
              ))}
            </div>
            <Button
              size="lg"
              className="w-full max-w-xs h-16 text-2xl"
              onClick={handleSubmit}
              disabled={!selectedMood}
            >
              <Send className="mr-4 h-6 w-6" />
              Submit
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
