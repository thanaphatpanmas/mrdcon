'use client';

import { Lock, Plus } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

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
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export const NewProjectCard: React.FC = () => {
  const router = useRouter();
  const handleNewProject = () => {
    router.push('/new-project');
  };
  return (
    <Card
      onClick={handleNewProject}
      className='animate-fade-in hidden cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-lg md:block'
    >
      <CardHeader>
        <AspectRatio ratio={16 / 9} className='bg-muted shimmer-bg rounded-md'>
          <Image
            src=''
            alt='Prototype'
            fill
            className='rounded-md object-cover'
          />
        </AspectRatio>
        <CardTitle className='sr-only'>New Project</CardTitle>
        <CardDescription className='sr-only'>
          Create a new project
        </CardDescription>
      </CardHeader>

      <CardContent className='flex items-center justify-center md:mt-4'>
        <div className='from-primary-500 to-primary-700 text-primary-foreground flex size-fit items-center justify-center gap-1 rounded-md bg-gradient-to-r px-2 py-1 shadow-md transition-all hover:scale-105'>
          <Plus className='size-4 md:size-5' />
          <span className='font-medium'>New Project</span>
        </div>
      </CardContent>

      <CardFooter className='justify-center gap-2'>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size='icon'
              className='size-6 shrink-0 md:size-8'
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
  );
};
