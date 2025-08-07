import { CreateContestForm } from '@/components/contests/CreateContestForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CreateContestPage() {
  return (
    <div className="container mx-auto max-w-3xl p-4 sm:p-6 lg:p-8">
       <Card className="animate-in fade-in-80 duration-500">
         <CardHeader>
           <CardTitle className="text-3xl font-headline">Create a New Contest</CardTitle>
           <CardDescription>Fill in the details below to set up your fantasy contest.</CardDescription>
         </CardHeader>
         <CardContent>
            <CreateContestForm />
         </CardContent>
       </Card>
    </div>
  );
}
