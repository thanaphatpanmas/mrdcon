import { AlertCircle, CheckCircle, Cpu, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

import { AppSidebar } from '@/components/app-bar/app-sidebar';
import { SiteHeader } from '@/components/project/site-header';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default function ProjectsPage() {
  const prototypeImageUrl = '/images/bed.jpg';
  const conformityData = [
    { label: 'Electrical safety', complete: true },
    { label: 'Mechanical safety', complete: false },
    { label: 'EMC compliance', complete: true },
  ];

  const tableData = [
    {
      component_name: 'หม้อแปลงไฟฟ้า',
      iec_clause: '8.7, 11.5',
      notes: 'ระบบต้องตัดไฟทันทีเมื่อเกิดไฟลัดวงจร, ต้องมีฉนวนป้องกันไฟฟ้า',
    },
  ];

  const projectInfo = {
    name: 'Syringe Pump',
    description: 'A precision infusion system for IV delivery.',
    componentCount: 5,
    iecClauseCount: 8,
    progress: 66,
  };

  return (
    <SidebarProvider>
      <AppSidebar variant='inset' />
      <SidebarInset>
        <SiteHeader />
        <main className='grid auto-rows-auto grid-cols-2 grid-rows-1 gap-4 p-4 md:gap-6 md:p-6'>
          <section className='grid auto-rows-auto grid-cols-1 grid-rows-2 gap-4'>
            <div className='rounded-lg border p-4'>
              <h2 className='mb-4 flex items-center gap-2 text-xl font-semibold'>
                <Cpu className='text-muted-foreground' size={20} /> Prototype
                Box
              </h2>
              <div className='mb-2 space-y-1'>
                <p className='font-medium'>Project: {projectInfo.name}</p>
                <p className='text-muted-foreground text-sm'>
                  {projectInfo.description}
                </p>
                <p className='text-sm'>
                  Component Count: {projectInfo.componentCount}
                </p>
                <p className='text-sm'>
                  IEC Clause Count: {projectInfo.iecClauseCount}
                </p>
              </div>
              <Button>Fill Component</Button>
            </div>
            <div className='rounded-lg border p-4'>
              <h2 className='mb-4 flex items-center gap-2 text-xl font-semibold'>
                <ShieldCheck className='text-muted-foreground' size={20} /> Risk
                Management / Design Control
              </h2>
              <div className='relative aspect-video w-full overflow-hidden rounded'>
                <Image
                  src={prototypeImageUrl}
                  alt='Uploaded Prototype'
                  fill
                  className='rounded object-cover'
                />
              </div>
            </div>
          </section>

          <section className='grid auto-rows-auto grid-cols-1 grid-rows-2 gap-4'>
            <div className='flex h-full flex-col rounded-lg border p-4'>
              <h2 className='mb-4 flex items-center gap-2 text-xl font-semibold'>
                <CheckCircle className='text-muted-foreground' size={20} />{' '}
                Conformity Standard Progression
              </h2>
              <ul className='mb-4 space-y-3'>
                {conformityData.map((item, idx) => (
                  <li key={idx} className='flex items-center justify-between'>
                    <span>{item.label}</span>
                    <div className='flex items-center gap-2'>
                      {item.complete ? (
                        <CheckCircle className='size-4 text-green-600' />
                      ) : (
                        <AlertCircle className='size-4 text-gray-400' />
                      )}
                      <Button size='sm' variant='outline'>
                        View
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className='mt-auto flex items-center justify-between pt-2'>
                <label className='text-nowrap text-sm font-medium'>
                  Progress: {projectInfo.progress}%
                </label>
                <Progress
                  value={projectInfo.progress}
                  className='ml-4 h-3 w-full'
                />
              </div>
            </div>

            <div className='rounded-lg border p-4'>
              <h2 className='mb-4 text-xl font-semibold'>
                Component Data Table
              </h2>
              <table className='w-full border-collapse text-sm'>
                <thead>
                  <tr className='border-b'>
                    <th className='px-2 py-2 text-left'>Component</th>
                    <th className='px-2 py-2 text-left'>IEC Clause</th>
                    <th className='px-2 py-2 text-left'>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, idx) => (
                    <tr key={idx} className='border-b'>
                      <td className='px-2 py-2'>{row.component_name}</td>
                      <td className='px-2 py-2'>{row.iec_clause}</td>
                      <td className='px-2 py-2'>{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
