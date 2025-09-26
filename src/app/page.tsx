import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Navigation } from '@/components/navigation';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-primary">
      <Navigation currentPage="Dashboard" />
      <div className="container mx-auto px-8 py-16">
        <main className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl font-bold text-white mb-4">ERP App</h1>
            <p className="text-xl text-white/80 max-w-2xl">
              A modern ERP application built with Next.js, TypeScript, and
              Tailwind CSS featuring a comprehensive component library with your
              custom theme.
            </p>
          </div>

          <Card className="w-full max-w-2xl bg-white/95 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-primary-darker text-2xl">
                Welcome to Your ERP System
              </CardTitle>
              <CardDescription className="text-lg">
                Explore the comprehensive component library with your custom
                design system
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-primary-darker">
                    🎨 Design System
                  </h3>
                  <p className="text-sm text-gray-600">
                    Custom color palette with semantic tokens and consistent
                    theming
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-primary-darker">
                    🧩 Components
                  </h3>
                  <p className="text-sm text-gray-600">
                    40+ pre-built components with multiple variants and states
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-primary-darker">
                    ⚡ Performance
                  </h3>
                  <p className="text-sm text-gray-600">
                    Optimized with Next.js 15, TypeScript, and modern tooling
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-primary-darker">
                    🔧 Developer Experience
                  </h3>
                  <p className="text-sm text-gray-600">
                    ESLint, Prettier, Husky, and comprehensive linting setup
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/components-demo">
                  <Button className="w-full sm:w-auto bg-primary-base hover:bg-primary-dark text-white">
                    View Component Library
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto border-primary-base text-primary-base hover:bg-primary-alpha-16"
                >
                  Get Started
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="text-white/60 text-sm">
            Built with Next.js 15 • TypeScript • Tailwind CSS • shadcn/ui
          </div>
        </main>
      </div>
    </div>
  );
}
