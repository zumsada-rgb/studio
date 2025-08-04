import { appConfig } from '@/config';

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <h1 className="text-5xl font-bold font-headline text-primary md:text-7xl">
        {appConfig.headlineText}
      </h1>
    </main>
  );
}
