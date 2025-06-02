'use client';

import {
  Folder,
  LayoutDashboardIcon,
  SettingsIcon,
  // Trash,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import * as React from 'react';

import { NavMain } from '@/components/app-bar/nav-main';
import { NavSecondary } from '@/components/app-bar/nav-secondary';
// import { NavStarred } from '@/components/app-bar/nav-starred';
import { NavUser } from '@/components/app-bar/nav-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';

// !FEATURE STARRED
// !FEATURE REMOVE STARRED

const data = {
  user: {
    name: 'Entrepreneur',
    email: 'entrepreneur@example.com',
    avatar: '',
  },
  navMain: [
    {
      title: 'โปรเจกต์ทั้งหมด',
      url: 'project',
      icon: LayoutDashboardIcon,
    },
    // {
    //   title: 'Trash',
    //   url: 'trash',
    //   icon: Trash,
    // },
  ],
  starred: [
    {
      name: 'Syringe',
      url: 'syringe',
      icon: Folder,
    },
    {
      name: 'Ventilator',
      url: 'ventilator',
      icon: Folder,
    },
  ],
  navSecondary: [
    {
      title: 'ตั้งค่า',
      url: '',
      icon: SettingsIcon,
    },
    // {
    //   title: 'Get Help',
    //   url: 'get-help',
    //   icon: HelpCircleIcon,
    // },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible='offcanvas' {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className='data-[slot=sidebar-menu-button]:!p-1.5'
            >
              <Link href=''>
                {/* <span className='text-base font-semibold'>MRDCON</span> */}
                <section
                  className='relative mx-auto w-full max-w-xs md:max-w-sm lg:max-w-md'
                  style={{ height: '180px' }}
                >
                  <Image
                    src='/images/icon.png'
                    alt='Prototype'
                    fill
                    className='rounded-md object-contain'
                    priority
                  />
                </section>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavStarred items={data.starred} /> */}
        <NavSecondary items={data.navSecondary} className='mt-auto' />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
