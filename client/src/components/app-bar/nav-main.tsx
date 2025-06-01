'use client';

import { type LucideIcon, Lock, PlusCircleIcon } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
  }[];
}) {
  return (
    <SidebarGroup>
      <SidebarGroupContent className='flex flex-col gap-2'>
        <SidebarMenu>
          <SidebarMenuItem className='flex items-center gap-2'>
            <SidebarMenuButton
              asChild
              tooltip='New Project'
              className='animate-fade-in min-w-8 bg-primary text-primary-foreground transition-transform duration-300 ease-linear hover:scale-105 hover:bg-primary/90 hover:text-primary-foreground hover:shadow-lg active:bg-primary/90 active:text-primary-foreground'
            >
              <Link href='/new-project'>
                <PlusCircleIcon />
                เพิ่ม โปรเจกต์ใหม่
              </Link>
            </SidebarMenuButton>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size='icon'
                  className='h-9 w-9 shrink-0'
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
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild>
                <a href={item.url}>
                  {item.icon && <item.icon />}
                  <span>{item.title}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
