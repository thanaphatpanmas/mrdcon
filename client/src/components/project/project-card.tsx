'use client';

import clsx from 'clsx';
import { LayoutDashboardIcon, ListCheck, Star } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { AspectRatio } from '@/components/ui/aspect-ratio';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface Project {
  id: number;
  name: string;
  componentCount: number;
  requirementCount: number;
  progress: number;
  isStarred: boolean;
  createdAt: string;
  userId: number;
}

interface Props {
  project: Project;
}

export const ProjectCard: React.FC<Props> = ({ project }) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/project/${project.name}`);
  };
  return (
    <Card
      onClick={handleClick}
      className='animate-fade-in cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-xl'
    >
      <CardHeader className='relative pb-2'>
        <Star
          className={clsx(
            'absolute right-2 top-3 size-4 transition-transform duration-300 hover:scale-125',
            project.isStarred && 'fill-yellow-400 text-yellow-400',
          )}
        />
        <AspectRatio ratio={16 / 9} className='shimmer-bg rounded-md bg-muted'>
          <Image
            src=''
            alt='Prototype'
            fill
            className='size-full rounded-md object-fill shadow-md'
          />
        </AspectRatio>
        <CardTitle className='text-2xl font-semibold tabular-nums'>
          {project.name}
        </CardTitle>
        <CardDescription className='sr-only'>
          Project description
        </CardDescription>
      </CardHeader>
      <CardContent className='flex flex-col gap-1 text-muted-foreground'>
        <CardDescription className='flex items-center gap-2'>
          <LayoutDashboardIcon className='size-4' />
          ฟังก์ชันการทำงาน: {project.componentCount}
        </CardDescription>
        <CardDescription className='flex items-center gap-2'>
          <LayoutDashboardIcon className='size-4' />
          ส่วนประกอบ: {project.componentCount}
        </CardDescription>
        <CardDescription className='flex items-center gap-2'>
          <ListCheck className='size-4' />
          เอกสาร: {project.requirementCount}
        </CardDescription>
      </CardContent>
      <CardFooter className='flex w-full flex-col items-start'>
        <label className='text-sm font-medium'>
          ความคืบหน้า: {project.progress}%
        </label>
        <Progress value={project.progress} className='mt-2 h-3' />
      </CardFooter>
    </Card>
  );
};
