'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Home, Layout, Settings, User } from 'lucide-react';

interface NavigationProps {
  currentPage?: string;
  showBreadcrumb?: boolean;
}

export function Navigation({
  currentPage,
  showBreadcrumb = true,
}: NavigationProps) {
  return (
    <nav className="bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">
                  E
                </span>
              </div>
              <span className="text-xl font-bold text-foreground">ERP App</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/">
              <Button
                variant="ghost"
                className="text-foreground hover:text-primary"
              >
                <Home className="w-4 h-4 mr-2" />
                Home
              </Button>
            </Link>
            <Link href="/components-demo">
              <Button
                variant="ghost"
                className="text-foreground hover:text-primary"
              >
                <Layout className="w-4 h-4 mr-2" />
                Components
              </Button>
            </Link>
            <Link href="/design-system">
              <Button
                variant="ghost"
                className="text-foreground hover:text-primary"
              >
                <Settings className="w-4 h-4 mr-2" />
                Design System
              </Button>
            </Link>
            <Link href="/settings">
              <Button
                variant="ghost"
                className="text-foreground hover:text-primary"
              >
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </Link>
            <Link href="/profile">
              <Button
                variant="ghost"
                className="text-foreground hover:text-primary"
              >
                <User className="w-4 h-4 mr-2" />
                Profile
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </Button>
          </div>
        </div>

        {/* Breadcrumb */}
        {showBreadcrumb && (
          <div className="mt-3">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/" className="flex items-center">
                      <Home className="w-3 h-3 mr-1" />
                      Home
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                {currentPage && (
                  <>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage className="text-muted-foreground">
                        {currentPage}
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                )}
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        )}
      </div>
    </nav>
  );
}
