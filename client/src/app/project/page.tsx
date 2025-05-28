import { AppSidebar } from '@/components/app-bar/app-sidebar';
import { NewProjectCard } from '@/components/project/new-project-card';
import { ProjectCard } from '@/components/project/project-card';
import { SiteHeader } from '@/components/project/site-header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

import projects from '@/__mocks__/response/projects.json';

export default function ProjectPage() {
  return (
    <SidebarProvider>
      <AppSidebar variant='inset' />
      <SidebarInset>
        <SiteHeader />
        <main className='grid grid-cols-1 gap-4 p-4 md:grid-cols-2 md:gap-6 md:p-6 lg:grid-cols-3'>
          <NewProjectCard />

          {/* PROJECT LIST */}
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
