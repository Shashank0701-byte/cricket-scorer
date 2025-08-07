'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { cn } from '@/lib/utils';

const createContestSchema = z.object({
  contestName: z.string().min(3, 'Contest name must be at least 3 characters.'),
  teamSize: z.number().min(3).max(11).default(11),
  maxFromTeam: z.number().min(1).max(10).default(7),
  numWinners: z.enum(['1', '3', '5', '10']),
});

type CreateContestFormValues = z.infer<typeof createContestSchema>;

export function CreateContestForm() {
  const { toast } = useToast();
  const form = useForm<CreateContestFormValues>({
    resolver: zodResolver(createContestSchema),
    defaultValues: {
      contestName: '',
      teamSize: 11,
      maxFromTeam: 7,
      numWinners: '1',
    },
  });

  const onSubmit = (data: CreateContestFormValues) => {
    console.log(data);
    toast({
      title: 'Contest Created!',
      description: `Your contest "${data.contestName}" has been successfully created.`,
      className: 'bg-primary text-primary-foreground'
    });
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="contestName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contest Name</FormLabel>
              <FormControl>
                <Input placeholder="E.g., Weekend Champions League" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="teamSize"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Team Size: {field.value} Players</FormLabel>
              <FormControl>
                <Slider
                  min={3}
                  max={11}
                  step={1}
                  value={[field.value]}
                  onValueChange={(value) => field.onChange(value[0])}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="maxFromTeam"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Max Players from a Single Team: {field.value}</FormLabel>
              <FormControl>
                <Slider
                  min={1}
                  max={10}
                  step={1}
                  value={[field.value]}
                  onValueChange={(value) => field.onChange(value[0])}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
            control={form.control}
            name="numWinners"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel>Number of Winners</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex flex-col sm:flex-row gap-4"
                  >
                    {['1', '3', '5', '10'].map(val => (
                       <FormItem key={val} className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value={val} />
                          </FormControl>
                          <FormLabel className="font-normal">{val === '1' ? 'Winner takes all' : `${val} Winners`}</FormLabel>
                       </FormItem>
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

        <Button type="submit" className="w-full sm:w-auto" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Creating...' : 'Create Contest'}
        </Button>
      </form>
    </Form>
  );
}
