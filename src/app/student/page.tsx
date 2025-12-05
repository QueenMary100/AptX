import Link from 'next/link';
import { BookOpen, PlayCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';

const lessons = [
    { id: 'solar-system', title: 'Our Solar System', description: 'Learn about the sun, planets, and moons!'},
    { id: 'jungle-animals', title: 'Jungle Animals', description: 'Meet the lions, elephants, and monkeys.'},
]

export default function StudentDashboard() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">My Dashboard</h1>
      </div>
      <div
        className="flex flex-1 items-start justify-start rounded-lg border border-dashed shadow-sm p-8"
      >
        <div className="grid w-full gap-8">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Welcome back, Alex!</h2>
                <p className="text-muted-foreground">Ready to learn something new today?</p>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {lessons.map(lesson => (
                    <Card key={lesson.id}>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BookOpen className="w-5 h-5 text-primary"/>
                                {lesson.title}
                            </CardTitle>
                            <CardDescription>{lesson.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-20 bg-muted rounded-md flex items-center justify-center">
                                <p className="text-sm text-muted-foreground">Image preview</p>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button asChild className="w-full">
                                <Link href={`/student/lesson/${lesson.id}`}>
                                    <PlayCircle className="mr-2 h-4 w-4"/>
                                    Start Lesson
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
      </div>
    </>
  );
}
