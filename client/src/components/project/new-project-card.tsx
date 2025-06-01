'use client';

import { Lock, Plus } from 'lucide-react';
import Image from 'next/image';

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

export const NewProjectCard = ({ onSwitch }: { onSwitch: () => void }) => {
  return (
    <Card
      onClick={onSwitch}
      className='animate-fade-in hidden cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-lg md:block'
    >
      <CardHeader>
        <AspectRatio ratio={16 / 9} className='shimmer-bg rounded-md bg-muted'>
          <Image
            src='/images/new-project.png'
            alt='Prototype'
            fill
            className='size-full rounded-md object-fill shadow-md'
          />
        </AspectRatio>
        <CardTitle className='sr-only'>New Project</CardTitle>
        <CardDescription className='sr-only'>
          Create a new project
        </CardDescription>
      </CardHeader>

      <CardContent className='flex items-center justify-center md:mt-4'>
        <div className='flex size-fit items-center justify-center gap-1 rounded-md bg-gradient-to-r from-primary-500 to-primary-700 px-2 py-1 text-primary-foreground shadow-md transition-all hover:scale-105'>
          <Plus className='size-4 md:size-5' />
          <span className='font-medium'>เพิ่ม โปรเจกต์ใหม่ !</span>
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
            อยู่ในขั้นทดลองใช้งาน
            <br /> อัปเกรดเพื่อปลดล็อกฟังก์ชันต่างๆ
          </TooltipContent>
        </Tooltip>
        <CardDescription>
          สามารถสร้างได้อีก
          <br /> 1 โปรเจกต์
        </CardDescription>
      </CardFooter>
    </Card>
  );
};
