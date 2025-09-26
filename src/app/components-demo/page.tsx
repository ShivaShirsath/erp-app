'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Toggle } from '@/components/ui/toggle';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { toast } from 'sonner';
import {
  Bell,
  Settings,
  User,
  Edit,
  AlertCircle,
  Info,
  CheckCircle,
  Bold,
  Italic,
  Underline,
} from 'lucide-react';

export default function ComponentsDemo() {
  const [sliderValue, setSliderValue] = useState([50]);
  const [progressValue] = useState(33);

  return (
    <div className="min-h-screen bg-gradient-primary p-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-white">
            Component Library Demo
          </h1>
          <p className="text-xl text-white/80">
            Showcasing all components with your custom theme
          </p>
        </div>

        {/* Buttons Section */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-primary-darker">Buttons</CardTitle>
            <CardDescription>
              Different button variants and sizes
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <Button
                variant="default"
                className="bg-primary-base hover:bg-primary-dark"
              >
                Primary
              </Button>
              <Button
                variant="secondary"
                className="bg-secondary-base hover:bg-secondary-dark"
              >
                Secondary
              </Button>
              <Button
                variant="outline"
                className="border-primary-base text-primary-base hover:bg-primary-alpha-16"
              >
                Outline
              </Button>
              <Button
                variant="ghost"
                className="text-primary-base hover:bg-primary-alpha-16"
              >
                Ghost
              </Button>
              <Button
                variant="destructive"
                className="bg-orange-300 hover:bg-orange-400"
              >
                Destructive
              </Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Alerts Section */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-primary-darker">Alerts</CardTitle>
            <CardDescription>Different alert types and styles</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert className="border-primary-base bg-primary-alpha-16">
              <AlertCircle className="h-4 w-4 text-primary-base" />
              <AlertTitle className="text-primary-darker">
                Primary Alert
              </AlertTitle>
              <AlertDescription className="text-primary-darker/80">
                This is a primary alert with your custom theme colors.
              </AlertDescription>
            </Alert>
            <Alert className="border-secondary-base bg-secondary-alpha-16">
              <Info className="h-4 w-4 text-secondary-base" />
              <AlertTitle className="text-secondary-darker">
                Info Alert
              </AlertTitle>
              <AlertDescription className="text-secondary-darker/80">
                This is an info alert with secondary colors.
              </AlertDescription>
            </Alert>
            <Alert className="border-orange-300 bg-orange-50">
              <AlertCircle className="h-4 w-4 text-orange-300" />
              <AlertTitle className="text-orange-900">Warning Alert</AlertTitle>
              <AlertDescription className="text-orange-800">
                This is a warning alert with orange accent colors.
              </AlertDescription>
            </Alert>
            <Alert className="border-green-500 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <AlertTitle className="text-green-900">Success Alert</AlertTitle>
              <AlertDescription className="text-green-800">
                This is a success alert with green colors.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Cards Section */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-primary-darker">Cards</CardTitle>
            <CardDescription>Different card layouts and styles</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="border-primary-base/20 hover:border-primary-base/40 transition-colors">
                <CardHeader>
                  <CardTitle className="text-primary-darker">
                    Primary Card
                  </CardTitle>
                  <CardDescription>
                    Card with primary theme colors
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    This card uses your primary color scheme.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-primary-base hover:bg-primary-dark">
                    Action
                  </Button>
                </CardFooter>
              </Card>

              <Card className="border-secondary-base/20 hover:border-secondary-base/40 transition-colors">
                <CardHeader>
                  <CardTitle className="text-secondary-darker">
                    Secondary Card
                  </CardTitle>
                  <CardDescription>
                    Card with secondary theme colors
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    This card uses your secondary color scheme.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="outline"
                    className="w-full border-secondary-base text-secondary-base hover:bg-secondary-alpha-16"
                  >
                    Action
                  </Button>
                </CardFooter>
              </Card>

              <Card className="border-orange-300/20 hover:border-orange-300/40 transition-colors">
                <CardHeader>
                  <CardTitle className="text-orange-900">Accent Card</CardTitle>
                  <CardDescription>
                    Card with accent theme colors
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    This card uses your accent color scheme.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-orange-300 hover:bg-orange-400 text-white">
                    Action
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Form Elements Section */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-primary-darker">Form Elements</CardTitle>
            <CardDescription>
              Input fields, selects, and form controls
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-primary-darker">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className="border-primary-base/30 focus:border-primary-base focus:ring-primary-alpha-16"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-primary-darker">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  className="border-primary-base/30 focus:border-primary-base focus:ring-primary-alpha-16"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-primary-darker">
                Message
              </Label>
              <Textarea
                id="message"
                placeholder="Enter your message"
                className="border-primary-base/30 focus:border-primary-base focus:ring-primary-alpha-16"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-primary-darker">Country</Label>
              <Select>
                <SelectTrigger className="border-primary-base/30 focus:border-primary-base focus:ring-primary-alpha-16">
                  <SelectValue placeholder="Select a country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="us">United States</SelectItem>
                  <SelectItem value="uk">United Kingdom</SelectItem>
                  <SelectItem value="ca">Canada</SelectItem>
                  <SelectItem value="au">Australia</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  className="border-primary-base data-[state=checked]:bg-primary-base data-[state=checked]:border-primary-base"
                />
                <Label htmlFor="terms" className="text-primary-darker">
                  Accept terms and conditions
                </Label>
              </div>

              <div className="space-y-2">
                <Label className="text-primary-darker">Gender</Label>
                <RadioGroup defaultValue="male">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem
                      value="male"
                      id="male"
                      className="border-primary-base data-[state=checked]:bg-primary-base data-[state=checked]:border-primary-base"
                    />
                    <Label htmlFor="male" className="text-primary-darker">
                      Male
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem
                      value="female"
                      id="female"
                      className="border-primary-base data-[state=checked]:bg-primary-base data-[state=checked]:border-primary-base"
                    />
                    <Label htmlFor="female" className="text-primary-darker">
                      Female
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="notifications"
                  className="data-[state=checked]:bg-primary-base"
                />
                <Label htmlFor="notifications" className="text-primary-darker">
                  Enable notifications
                </Label>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-primary-darker">
                Volume: {sliderValue[0]}%
              </Label>
              <Slider
                value={sliderValue}
                onValueChange={setSliderValue}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-primary-darker">
                Progress: {progressValue}%
              </Label>
              <Progress value={progressValue} className="w-full" />
            </div>
          </CardContent>
        </Card>

        {/* Badges and Avatars Section */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-primary-darker">
              Badges & Avatars
            </CardTitle>
            <CardDescription>
              Status indicators and user representations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-primary-darker mb-2">
                  Badges
                </h4>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-primary-base hover:bg-primary-dark">
                    Primary
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-secondary-base hover:bg-secondary-dark"
                  >
                    Secondary
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-primary-base text-primary-base"
                  >
                    Outline
                  </Badge>
                  <Badge
                    variant="destructive"
                    className="bg-orange-300 hover:bg-orange-400"
                  >
                    Destructive
                  </Badge>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-primary-darker mb-2">
                  Avatars
                </h4>
                <div className="flex gap-4">
                  <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback className="bg-primary-base text-white">
                      CN
                    </AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback className="bg-secondary-base text-white">
                      AB
                    </AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback className="bg-orange-300 text-white">
                      CD
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs Section */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-primary-darker">Tabs</CardTitle>
            <CardDescription>
              Organized content with tab navigation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="account" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger
                  value="account"
                  className="data-[state=active]:bg-primary-base data-[state=active]:text-white"
                >
                  Account
                </TabsTrigger>
                <TabsTrigger
                  value="password"
                  className="data-[state=active]:bg-primary-base data-[state=active]:text-white"
                >
                  Password
                </TabsTrigger>
                <TabsTrigger
                  value="settings"
                  className="data-[state=active]:bg-primary-base data-[state=active]:text-white"
                >
                  Settings
                </TabsTrigger>
              </TabsList>
              <TabsContent value="account" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-primary-darker">
                    Name
                  </Label>
                  <Input id="name" placeholder="Enter your name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-primary-darker">
                    Username
                  </Label>
                  <Input id="username" placeholder="Enter your username" />
                </div>
              </TabsContent>
              <TabsContent value="password" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current" className="text-primary-darker">
                    Current password
                  </Label>
                  <Input id="current" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new" className="text-primary-darker">
                    New password
                  </Label>
                  <Input id="new" type="password" />
                </div>
              </TabsContent>
              <TabsContent value="settings" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="theme" className="text-primary-darker">
                    Theme
                  </Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select theme" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Accordion Section */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-primary-darker">Accordion</CardTitle>
            <CardDescription>Collapsible content sections</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-primary-darker hover:text-primary-base">
                  Is it accessible?
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  Yes. It adheres to the WAI-ARIA design pattern.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-primary-darker hover:text-primary-base">
                  Is it styled?
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  Yes. It comes with default styles that matches the other
                  components&apos; aesthetic.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-primary-darker hover:text-primary-base">
                  Is it animated?
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  Yes. It&apos;s animated by default, but you can disable it if
                  you prefer.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Dialog and Alert Dialog Section */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-primary-darker">Dialogs</CardTitle>
            <CardDescription>
              Modal dialogs and confirmation dialogs
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-primary-base hover:bg-primary-dark">
                    Open Dialog
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle className="text-primary-darker">
                      Edit Profile
                    </DialogTitle>
                    <DialogDescription>
                      Make changes to your profile here. Click save when
                      you&apos;re done.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label
                        htmlFor="name"
                        className="text-right text-primary-darker"
                      >
                        Name
                      </Label>
                      <Input
                        id="name"
                        value="Pedro Duarte"
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label
                        htmlFor="username"
                        className="text-right text-primary-darker"
                      >
                        Username
                      </Label>
                      <Input
                        id="username"
                        value="@peduarte"
                        className="col-span-3"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="submit"
                      className="bg-primary-base hover:bg-primary-dark"
                    >
                      Save changes
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="destructive"
                    className="bg-orange-300 hover:bg-orange-400"
                  >
                    Delete Account
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle className="text-primary-darker">
                      Are you absolutely sure?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete
                      your account and remove your data from our servers.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction className="bg-orange-300 hover:bg-orange-400">
                      Continue
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </CardContent>
        </Card>

        {/* Dropdown Menu Section */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-primary-darker">Dropdown Menu</CardTitle>
            <CardDescription>Contextual menu with actions</CardDescription>
          </CardHeader>
          <CardContent>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="border-primary-base text-primary-base hover:bg-primary-alpha-16"
                >
                  Open Menu
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuLabel className="text-primary-darker">
                  My Account
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-gray-700">
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="text-gray-700">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-gray-700">
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>

        {/* Table Section */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-primary-darker">Data Table</CardTitle>
            <CardDescription>Structured data presentation</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-primary-darker">Name</TableHead>
                  <TableHead className="text-primary-darker">Status</TableHead>
                  <TableHead className="text-primary-darker">Email</TableHead>
                  <TableHead className="text-primary-darker">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">John Doe</TableCell>
                  <TableCell>
                    <Badge className="bg-green-100 text-green-800">
                      Active
                    </Badge>
                  </TableCell>
                  <TableCell>john@example.com</TableCell>
                  <TableCell>
                    <Button size="sm" variant="ghost">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Jane Smith</TableCell>
                  <TableCell>
                    <Badge className="bg-yellow-100 text-yellow-800">
                      Pending
                    </Badge>
                  </TableCell>
                  <TableCell>jane@example.com</TableCell>
                  <TableCell>
                    <Button size="sm" variant="ghost">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Bob Johnson</TableCell>
                  <TableCell>
                    <Badge className="bg-red-100 text-red-800">Inactive</Badge>
                  </TableCell>
                  <TableCell>bob@example.com</TableCell>
                  <TableCell>
                    <Button size="sm" variant="ghost">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Toast Demo */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-primary-darker">
              Toast Notifications
            </CardTitle>
            <CardDescription>Show different toast types</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Button
                onClick={() => toast('Hello World!')}
                className="bg-primary-base hover:bg-primary-dark"
              >
                Show Toast
              </Button>
              <Button
                onClick={() => toast.success('Success!')}
                variant="outline"
                className="border-green-500 text-green-500 hover:bg-green-50"
              >
                Success Toast
              </Button>
              <Button
                onClick={() => toast.error('Error occurred!')}
                variant="outline"
                className="border-red-500 text-red-500 hover:bg-red-50"
              >
                Error Toast
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Additional Components */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-primary-darker">
              Additional Components
            </CardTitle>
            <CardDescription>More UI components and utilities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Breadcrumb */}
            <div>
              <h4 className="text-sm font-medium text-primary-darker mb-2">
                Breadcrumb
              </h4>
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink
                      href="/"
                      className="text-primary-base hover:text-primary-dark"
                    >
                      Home
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink
                      href="/components"
                      className="text-primary-base hover:text-primary-dark"
                    >
                      Components
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage className="text-primary-darker">
                      Demo
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>

            {/* Separator */}
            <div>
              <h4 className="text-sm font-medium text-primary-darker mb-2">
                Separator
              </h4>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">Content above separator</p>
                <Separator className="bg-primary-base/20" />
                <p className="text-sm text-gray-600">Content below separator</p>
              </div>
            </div>

            {/* Skeleton */}
            <div>
              <h4 className="text-sm font-medium text-primary-darker mb-2">
                Skeleton Loading
              </h4>
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px] bg-primary-alpha-16" />
                <Skeleton className="h-4 w-[200px] bg-primary-alpha-16" />
                <Skeleton className="h-4 w-[150px] bg-primary-alpha-16" />
              </div>
            </div>

            {/* Toggle */}
            <div>
              <h4 className="text-sm font-medium text-primary-darker mb-2">
                Toggle
              </h4>
              <div className="flex gap-2">
                <Toggle
                  aria-label="Toggle italic"
                  className="data-[state=on]:bg-primary-base data-[state=on]:text-white"
                >
                  <Settings className="h-4 w-4" />
                </Toggle>
                <Toggle
                  aria-label="Toggle bold"
                  className="data-[state=on]:bg-secondary-base data-[state=on]:text-white"
                >
                  <Bell className="h-4 w-4" />
                </Toggle>
              </div>
            </div>

            {/* Toggle Group */}
            <div>
              <h4 className="text-sm font-medium text-primary-darker mb-2">
                Toggle Group
              </h4>
              <ToggleGroup type="multiple" className="justify-start">
                <ToggleGroupItem
                  value="bold"
                  aria-label="Toggle bold"
                  className="data-[state=on]:bg-primary-base data-[state=on]:text-white"
                >
                  <Bold className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="italic"
                  aria-label="Toggle italic"
                  className="data-[state=on]:bg-primary-base data-[state=on]:text-white"
                >
                  <Italic className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="underline"
                  aria-label="Toggle underline"
                  className="data-[state=on]:bg-primary-base data-[state=on]:text-white"
                >
                  <Underline className="h-4 w-4" />
                </ToggleGroupItem>
              </ToggleGroup>
            </div>

            {/* Tooltip */}
            <div>
              <h4 className="text-sm font-medium text-primary-darker mb-2">
                Tooltip
              </h4>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="outline"
                      className="border-primary-base text-primary-base hover:bg-primary-alpha-16"
                    >
                      Hover me
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>This is a tooltip</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            {/* Hover Card */}
            <div>
              <h4 className="text-sm font-medium text-primary-darker mb-2">
                Hover Card
              </h4>
              <HoverCard>
                <HoverCardTrigger asChild>
                  <Button
                    variant="link"
                    className="text-primary-base hover:text-primary-dark"
                  >
                    @nextjs
                  </Button>
                </HoverCardTrigger>
                <HoverCardContent className="w-80">
                  <div className="flex justify-between space-x-4">
                    <Avatar>
                      <AvatarImage src="https://github.com/vercel.png" />
                      <AvatarFallback>VC</AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                      <h4 className="text-sm font-semibold">@nextjs</h4>
                      <p className="text-sm text-gray-600">
                        The React Framework – created and maintained by @vercel.
                      </p>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
