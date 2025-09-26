'use client';

import { Navigation } from '@/components/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function DesignSystem() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation currentPage="Design System" />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-foreground">
              Design System
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Complete design system with semantic tokens, spacing, shadows, and
              typography
            </p>
          </div>

          {/* Token System */}
          <Card>
            <CardHeader>
              <CardTitle>Token System</CardTitle>
              <CardDescription>
                Comprehensive color token system organized by category
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Primary Color {primary} */}
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Primary Color {'{primary}'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-primary-darker rounded-lg border"></div>
                    <p className="text-sm font-medium">primary-darker</p>
                    <p className="text-xs text-muted-foreground">blue-700</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-primary-dark rounded-lg border"></div>
                    <p className="text-sm font-medium">primary-dark</p>
                    <p className="text-xs text-muted-foreground">blue-600</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-primary-base rounded-lg border"></div>
                    <p className="text-sm font-medium">primary-base</p>
                    <p className="text-xs text-muted-foreground">blue-500</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-primary-alpha-16 rounded-lg border"></div>
                    <p className="text-sm font-medium">primary-alpha-16</p>
                    <p className="text-xs text-muted-foreground">blue-200</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-primary-alpha-10 rounded-lg border"></div>
                    <p className="text-sm font-medium">primary-alpha-10</p>
                    <p className="text-xs text-muted-foreground">blue-50</p>
                  </div>
                </div>
              </div>

              {/* Secondary Color {primary} */}
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Secondary Color {'{primary}'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-secondary-darker rounded-lg border"></div>
                    <p className="text-sm font-medium">secondary-darker</p>
                    <p className="text-xs text-muted-foreground">blue-700</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-secondary-dark rounded-lg border"></div>
                    <p className="text-sm font-medium">secondary-dark</p>
                    <p className="text-xs text-muted-foreground">blue-600</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-secondary-base rounded-lg border"></div>
                    <p className="text-sm font-medium">secondary-base</p>
                    <p className="text-xs text-muted-foreground">blue-500</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-secondary-alpha-16 rounded-lg border"></div>
                    <p className="text-sm font-medium">secondary-alpha-16</p>
                    <p className="text-xs text-muted-foreground">blue-200</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-secondary-alpha-10 rounded-lg border"></div>
                    <p className="text-sm font-medium">secondary-alpha-10</p>
                    <p className="text-xs text-muted-foreground">blue-50</p>
                  </div>
                </div>
              </div>

              {/* Background Color {bg} */}
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Background Color {'{bg}'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-bg-strong-950 rounded-lg border"></div>
                    <p className="text-sm font-medium">bg-strong-950</p>
                    <p className="text-xs text-muted-foreground">neutral-950</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-bg-surface-800 rounded-lg border"></div>
                    <p className="text-sm font-medium">bg-surface-800</p>
                    <p className="text-xs text-muted-foreground">neutral-800</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-bg-sub-300 rounded-lg border"></div>
                    <p className="text-sm font-medium">bg-sub-300</p>
                    <p className="text-xs text-muted-foreground">neutral-300</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-bg-soft-200 rounded-lg border"></div>
                    <p className="text-sm font-medium">bg-soft-200</p>
                    <p className="text-xs text-muted-foreground">neutral-200</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-bg-weak-50 rounded-lg border"></div>
                    <p className="text-sm font-medium">bg-weak-50</p>
                    <p className="text-xs text-muted-foreground">neutral-50</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-bg-white-0 rounded-lg border"></div>
                    <p className="text-sm font-medium">bg-white-0</p>
                    <p className="text-xs text-muted-foreground">white</p>
                  </div>
                </div>
              </div>

              {/* Text Color {text} */}
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Text Color {'{text}'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-text-strong-950 rounded-lg border"></div>
                    <p className="text-sm font-medium">text-strong-950</p>
                    <p className="text-xs text-muted-foreground">neutral-950</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-text-sub-600 rounded-lg border"></div>
                    <p className="text-sm font-medium">text-sub-600</p>
                    <p className="text-xs text-muted-foreground">neutral-600</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-text-soft-400 rounded-lg border"></div>
                    <p className="text-sm font-medium">text-soft-400</p>
                    <p className="text-xs text-muted-foreground">neutral-400</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-text-disabled-300 rounded-lg border"></div>
                    <p className="text-sm font-medium">text-disabled-300</p>
                    <p className="text-xs text-muted-foreground">neutral-300</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-text-white-0 rounded-lg border"></div>
                    <p className="text-sm font-medium">text-white-0</p>
                    <p className="text-xs text-muted-foreground">white</p>
                  </div>
                </div>
              </div>

              {/* Static Color {static} */}
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Static Color {'{static}'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-static-black rounded-lg border"></div>
                    <p className="text-sm font-medium">static-black</p>
                    <p className="text-xs text-muted-foreground">neutral-950</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-static-white rounded-lg border"></div>
                    <p className="text-sm font-medium">static-white</p>
                    <p className="text-xs text-muted-foreground">white</p>
                  </div>
                </div>
              </div>

              {/* Icon Color {icon} */}
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Icon Color {'{icon}'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-icon-strong-950 rounded-lg border"></div>
                    <p className="text-sm font-medium">icon-strong-950</p>
                    <p className="text-xs text-muted-foreground">neutral-950</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-icon-sub-600 rounded-lg border"></div>
                    <p className="text-sm font-medium">icon-sub-600</p>
                    <p className="text-xs text-muted-foreground">neutral-600</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-icon-soft-400 rounded-lg border"></div>
                    <p className="text-sm font-medium">icon-soft-400</p>
                    <p className="text-xs text-muted-foreground">neutral-400</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-icon-disabled-300 rounded-lg border"></div>
                    <p className="text-sm font-medium">icon-disabled-300</p>
                    <p className="text-xs text-muted-foreground">neutral-300</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-icon-white-0 rounded-lg border"></div>
                    <p className="text-sm font-medium">icon-white-0</p>
                    <p className="text-xs text-muted-foreground">white</p>
                  </div>
                </div>
              </div>

              {/* Stroke Color {stroke} */}
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Stroke Color {'{stroke}'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-stroke-strong-950 rounded-lg border"></div>
                    <p className="text-sm font-medium">stroke-strong-950</p>
                    <p className="text-xs text-muted-foreground">neutral-950</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-stroke-sub-300 rounded-lg border"></div>
                    <p className="text-sm font-medium">stroke-sub-300</p>
                    <p className="text-xs text-muted-foreground">neutral-300</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-stroke-soft-200 rounded-lg border"></div>
                    <p className="text-sm font-medium">stroke-soft-200</p>
                    <p className="text-xs text-muted-foreground">neutral-200</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-stroke-white-0 rounded-lg border"></div>
                    <p className="text-sm font-medium">stroke-white-0</p>
                    <p className="text-xs text-muted-foreground">white</p>
                  </div>
                </div>
              </div>

              {/* Information {state/information} */}
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Information {'{state/information}'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-information-dark rounded-lg border"></div>
                    <p className="text-sm font-medium">information-dark</p>
                    <p className="text-xs text-muted-foreground">blue-700</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-information-base rounded-lg border"></div>
                    <p className="text-sm font-medium">information-base</p>
                    <p className="text-xs text-muted-foreground">blue-500</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-information-light rounded-lg border"></div>
                    <p className="text-sm font-medium">information-light</p>
                    <p className="text-xs text-muted-foreground">blue-200</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-information-lighter rounded-lg border"></div>
                    <p className="text-sm font-medium">information-lighter</p>
                    <p className="text-xs text-muted-foreground">blue-50</p>
                  </div>
                </div>
              </div>

              {/* Warning {state/warning} */}
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Warning {'{state/warning}'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-warning-dark rounded-lg border"></div>
                    <p className="text-sm font-medium">warning-dark</p>
                    <p className="text-xs text-muted-foreground">orange-950</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-warning-base rounded-lg border"></div>
                    <p className="text-sm font-medium">warning-base</p>
                    <p className="text-xs text-muted-foreground">orange-500</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-warning-light rounded-lg border"></div>
                    <p className="text-sm font-medium">warning-light</p>
                    <p className="text-xs text-muted-foreground">orange-200</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-warning-lighter rounded-lg border"></div>
                    <p className="text-sm font-medium">warning-lighter</p>
                    <p className="text-xs text-muted-foreground">orange-50</p>
                  </div>
                </div>
              </div>

              {/* Error {state/error} */}
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Error {'{state/error}'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-error-dark rounded-lg border"></div>
                    <p className="text-sm font-medium">error-dark</p>
                    <p className="text-xs text-muted-foreground">red-950</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-error-base rounded-lg border"></div>
                    <p className="text-sm font-medium">error-base</p>
                    <p className="text-xs text-muted-foreground">red-500</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-error-light rounded-lg border"></div>
                    <p className="text-sm font-medium">error-light</p>
                    <p className="text-xs text-muted-foreground">red-200</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-error-lighter rounded-lg border"></div>
                    <p className="text-sm font-medium">error-lighter</p>
                    <p className="text-xs text-muted-foreground">red-50</p>
                  </div>
                </div>
              </div>

              {/* Success {state/success} */}
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Success {'{state/success}'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-success-dark rounded-lg border"></div>
                    <p className="text-sm font-medium">success-dark</p>
                    <p className="text-xs text-muted-foreground">green-950</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-success-base rounded-lg border"></div>
                    <p className="text-sm font-medium">success-base</p>
                    <p className="text-xs text-muted-foreground">green-500</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-success-light rounded-lg border"></div>
                    <p className="text-sm font-medium">success-light</p>
                    <p className="text-xs text-muted-foreground">green-200</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-16 bg-success-lighter rounded-lg border"></div>
                    <p className="text-sm font-medium">success-lighter</p>
                    <p className="text-xs text-muted-foreground">green-50</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Spacing System */}
          <Card>
            <CardHeader>
              <CardTitle>Spacing System</CardTitle>
              <CardDescription>
                Consistent spacing scale from 0 to 96
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  0, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32,
                  40, 48, 64, 80, 96,
                ].map((space) => {
                  const pixelValue = space === 0 ? 0 : space * 4;
                  return (
                    <div key={space} className="flex items-center space-x-4">
                      <div className="w-16 text-sm font-mono text-muted-foreground">
                        {space}
                      </div>
                      <div className="flex-1">
                        <div
                          className="bg-primary-base h-4 rounded"
                          style={{ width: `${Math.min(pixelValue, 200)}px` }}
                        ></div>
                      </div>
                      <div className="w-20 text-sm text-muted-foreground">
                        {pixelValue}px
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Shadow System */}
          <Card>
            <CardHeader>
              <CardTitle>Shadow System</CardTitle>
              <CardDescription>
                Elevation levels with different shadow intensities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'].map((shadow) => (
                  <div key={shadow} className="text-center space-y-2">
                    <div
                      className={`w-20 h-20 bg-white rounded-lg mx-auto shadow-${shadow}`}
                    ></div>
                    <p className="text-sm font-medium">shadow-{shadow}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Border Radius System */}
          <Card>
            <CardHeader>
              <CardTitle>Border Radius System</CardTitle>
              <CardDescription>
                Consistent corner rounding from none to full
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {[
                  'none',
                  'xs',
                  'sm',
                  'md',
                  'lg',
                  'xl',
                  '2xl',
                  '3xl',
                  '4xl',
                  'full',
                ].map((radius) => (
                  <div key={radius} className="text-center space-y-2">
                    <div
                      className={`w-16 h-16 bg-primary-base mx-auto rounded-${radius}`}
                    ></div>
                    <p className="text-sm font-medium">rounded-{radius}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Typography System */}
          <Card>
            <CardHeader>
              <CardTitle>Typography System</CardTitle>
              <CardDescription>
                Text sizes from xs to 9xl with proper line heights
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  'xs',
                  'sm',
                  'base',
                  'lg',
                  'xl',
                  '2xl',
                  '3xl',
                  '4xl',
                  '5xl',
                  '6xl',
                  '7xl',
                  '8xl',
                  '9xl',
                ].map((size) => (
                  <div key={size} className="space-y-2">
                    <div className="flex items-baseline space-x-4">
                      <div className="w-16 text-sm font-mono text-muted-foreground">
                        text-{size}
                      </div>
                      <div className={`text-${size} font-medium`}>
                        So many books, so little time.
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Component Examples */}
          <Card>
            <CardHeader>
              <CardTitle>Component Examples</CardTitle>
              <CardDescription>
                Components using the design system tokens
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap gap-4">
                <Button>Primary Button</Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="destructive">Destructive Button</Button>
                <Button variant="outline">Outline Button</Button>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="destructive">Destructive</Badge>
                <Badge variant="outline">Outline</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Card with shadow-sm
                    </CardTitle>
                    <CardDescription>Small shadow elevation</CardDescription>
                  </CardHeader>
                </Card>
                <Card className="shadow-md">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Card with shadow-md
                    </CardTitle>
                    <CardDescription>Medium shadow elevation</CardDescription>
                  </CardHeader>
                </Card>
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Card with shadow-lg
                    </CardTitle>
                    <CardDescription>Large shadow elevation</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
