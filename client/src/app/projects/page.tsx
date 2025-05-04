import { LayoutDashboardIcon, ListCheck, Lock, Plus, Star } from 'lucide-react';
import Image from 'next/image';

import { AppSidebar } from '@/components/app-bar/app-sidebar';
import { SiteHeader } from '@/components/project/site-header';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export default function ProjectsPage() {
  return (
    <SidebarProvider>
      <AppSidebar variant='inset' />
      <SidebarInset>
        <SiteHeader />
        <main className='@container/main grid grid-cols-1 gap-4 p-4 md:grid-cols-2 md:gap-6 md:p-6 lg:grid-cols-4'>
          {/* NEW PROJECT CARD */}
          <Card className='@container/card hidden md:block cursor-pointer hover:shadow-md transition-shadow'>
            <CardHeader>
              <AspectRatio ratio={16 / 9} className='bg-muted rounded-md'>
                <Image
                  src=''
                  alt='Prototype'
                  fill
                  className='object-cover rounded-md'
                />
              </AspectRatio>
              <CardTitle className='sr-only'>New Project</CardTitle>
              <CardDescription className='sr-only'>
                Create a new project
              </CardDescription>
            </CardHeader>

            <CardContent className='flex items-center justify-center md:mt-4'>
              <div className='flex items-center justify-center gap-1 bg-primary text-primary-foreground size-fit py-1 px-2 rounded-md shadow-md'>
                <Plus className='size-4 md:size-5' />
                <span className='font-medium'>New Project</span>
              </div>
            </CardContent>

            <CardFooter className='justify-center gap-2'>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    size='icon'
                    className='size-6 md:size-8 shrink-0'
                    variant='outline'
                  >
                    <Lock />
                    <span className='sr-only'>Trial</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  Trial Plan limitations.
                  <br /> Upgrade for full feature access.
                </TooltipContent>
              </Tooltip>
              <CardDescription>remaining 1</CardDescription>
            </CardFooter>
          </Card>

          {/* CARD LIST */}
          <Card className='@container/card cursor-pointer hover:shadow-md transition-shadow'>
            <CardHeader className='relative pb-2'>
              <Star className='absolute right-2 top-3 size-4 md:size-3' />
              <AspectRatio ratio={16 / 9} className='bg-muted'>
                <Image
                  src=''
                  alt='Prototype'
                  fill
                  className='h-full w-full rounded-md object-cover'
                />
              </AspectRatio>
              <CardTitle className='text-2xl font-semibold tabular-nums'>
                Syringe
              </CardTitle>
              <CardDescription className='sr-only'>
                Project name
              </CardDescription>
            </CardHeader>
            <CardContent className='flex flex-col gap-1'>
              <CardDescription className='flex items-center gap-2'>
                <LayoutDashboardIcon className='size-4' />
                Components: 20
              </CardDescription>
              <CardDescription className='flex items-center gap-2'>
                <ListCheck className='size-4' />
                Requirements: 30
              </CardDescription>
            </CardContent>
            <CardFooter className='flex flex-col items-start w-full'>
              <label className='text-sm font-medium'>Progress: 70%</label>
              <Progress value={70} className='mt-2 h-3' />
            </CardFooter>
          </Card>
          <Card className='@container/card cursor-pointer hover:shadow-md transition-shadow'>
            <CardHeader className='relative pb-2'>
              <Star className='absolute right-2 top-3 size-4 md:size-3' />
              <AspectRatio ratio={16 / 9} className='bg-muted'>
                <Image
                  src=''
                  alt='Prototype'
                  fill
                  className='h-full w-full rounded-md object-cover'
                />
              </AspectRatio>
              <CardTitle className='text-2xl font-semibold tabular-nums'>
                Ventilator
              </CardTitle>
              <CardDescription className='sr-only'>
                Project name
              </CardDescription>
            </CardHeader>
            <CardContent className='flex flex-col gap-1'>
              <CardDescription className='flex items-center gap-2'>
                <LayoutDashboardIcon className='size-4' />
                Components: 46
              </CardDescription>
              <CardDescription className='flex items-center gap-2'>
                <ListCheck className='size-4' />
                Requirements: 58
              </CardDescription>
            </CardContent>
            <CardFooter className='flex flex-col items-start w-full'>
              <label className='text-sm font-medium'>Progress: 25%</label>
              <Progress value={25} className='mt-2 h-3' />
            </CardFooter>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
