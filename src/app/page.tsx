import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AptxLogo } from '@/components/icons';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Volume2, MessageCircle } from 'lucide-react';

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'login-hero');

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="px-4 lg:px-6 h-14 flex items-center border-b">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <AptxLogo className="h-6 w-6 text-primary" />
          <span className="ml-2 text-xl font-bold">AptX</span>
        </Link>
        <nav className="ml-auto hidden lg:flex gap-4 sm:gap-6">
          <Link
            href="/auth/login"
            className="text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
          >
            Login
          </Link>
          <Link
            href="/auth/signup"
            className="text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
          >
            Signup
          </Link>
          <Link
            href="/guardian"
            className="text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
          >
            Progress Tracking
          </Link>
          <Link
            href="/student"
            className="text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
          >
            Student Lessons
          </Link>
        </nav>
        <div className="ml-auto lg:ml-4">
            <Button asChild>
                <Link href="/auth/signup">Start Learning Now</Link>
            </Button>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 relative">
           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-background to-green-100/30 dark:to-green-900/20 -z-10"></div>
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                 <Badge variant="outline" className="w-fit">
                    <Sparkles className="w-4 h-4 mr-2 text-accent" />
                    AI-Powered Accessible Learning
                </Badge>
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Transform Curriculum Into <span className='text-primary'>Inclusive Learning</span> Experiences
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    AptX uses AI to simplify teacher curriculum into visual, audio-rich, and adaptive lessons designed
                    specifically for students with Down syndrome and other learning differences.
                  </p>
                </div>
              </div>
              <div className="relative">
                {heroImage && (
                    <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        width={600}
                        height={400}
                        data-ai-hint={heroImage.imageHint}
                        className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
                    />
                )}
                 <div className="absolute top-8 right-8 bg-accent/90 backdrop-blur-sm text-accent-foreground p-4 rounded-lg shadow-lg flex items-center gap-3">
                    <div className="bg-accent p-2 rounded-full">
                        <Volume2 className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <div>
                        <p className="font-bold">Audio Learning</p>
                        <p className="text-sm">Text-to-Speech</p>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
       <Button
        variant="default"
        size="icon"
        className="fixed bottom-8 right-8 rounded-full h-16 w-16 shadow-lg"
      >
        <MessageCircle className="h-8 w-8" />
        <span className="sr-only">Chat with AI Assistant</span>
      </Button>
    </div>
  );
}
