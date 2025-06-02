'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

import logger from '@/lib/logger';

import { AppSidebar } from '@/components/app-bar/app-sidebar';
import { NewProjectCard } from '@/components/project/new-project-card';
import { NewProjectForm } from '@/components/project/new-project-form';
import { ProjectCard } from '@/components/project/project-card';
import { SiteHeader } from '@/components/project/site-header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

import { getProjects, Project } from '@/app/api/project/route';

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export default function ProjectPage() {
  const [isAllProject, setIsAllProject] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);

  const fetchProjects = () => {
    getProjects()
      .then(setProjects)
      .catch((err) => logger(err, 'โหลดโปรเจกต์ล้มเหลว:'));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    if (isAllProject) {
      fetchProjects();
    }
  }, [isAllProject]);

  return (
    <SidebarProvider open={isAllProject}>
      <AppSidebar variant='inset' />
      <SidebarInset>
        <SiteHeader isAllProject={isAllProject} />
        <main className='p-4 md:p-6'>
          <AnimatePresence mode='wait'>
            {isAllProject ? (
              <motion.div
                key='all-project' // ✅ ใช้ key แบบ string คงที่
                initial='hidden'
                animate='show'
                exit='hidden'
                variants={containerVariants}
                className='grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3'
              >
                <motion.div variants={itemVariants}>
                  <NewProjectCard onSwitch={() => setIsAllProject(false)} />
                </motion.div>

                {projects.map((project) => (
                  <motion.div key={project.id} variants={itemVariants}>
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key='new-project-form' // ✅ ต้องใช้ key ที่ต่างจากอีกฝั่ง
                initial='hidden'
                animate='show'
                exit='hidden'
                variants={containerVariants}
              >
                <NewProjectForm
                  containerVariants={containerVariants}
                  itemVariants={itemVariants}
                  onSwitch={() => setIsAllProject(true)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
