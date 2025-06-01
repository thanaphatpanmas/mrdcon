'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

import { AppSidebar } from '@/components/app-bar/app-sidebar';
import { NewProjectCard } from '@/components/project/new-project-card';
import { NewProjectForm } from '@/components/project/new-project-form';
import { ProjectCard } from '@/components/project/project-card';
import { SiteHeader } from '@/components/project/site-header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

import projects from '@/__mocks__/response/projects.json';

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

  return (
    <SidebarProvider open={isAllProject}>
      <AppSidebar variant='inset' />
      <SidebarInset>
        <SiteHeader isAllProject={isAllProject} />
        <main className='p-4 md:p-6'>
          <AnimatePresence mode='wait'>
            {isAllProject ? (
              <motion.div
                key={isAllProject ? 'all-project' : 'new-project-form'}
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
              <NewProjectForm
                containerVariants={containerVariants}
                itemVariants={itemVariants}
              />
            )}

            {/* สร้าง Component สำหรับ แสดง new project ให้หน่อย โดย จะแสดง 1.ช่องกรอกชื่ออุปกรณ์ทางการแพทย์ 2.ช่องกรอกการทำงาน/การใช้งาน(โดยให้ช่องกรอกเป็น list ลงไป กดเพิ่มช่องลบช่องได้แต่ลบเหลือ 0 ช่องไม่ได้) 3.ช่องกรอกส่วนประกอบ(โดยให้ช่องกรอกเป็น list ลงไป กดเพิ่มช่องลบช่องได้แต่ลบเหลือ 0 ช่องไม่ได้)  4. มีอินพุตรูปภาพชื่อว่า รูปอุปกรณ์/ต้นแบบ 5. ส่วนที่ใช้โชว์รูปภาพ โดยถ้ายังไม่มีรูปภาพให้ทำการโชว์รูปตัวอย่างถ้ามีแล้วให้เอารูปนั้นมาโชว์ 6. ปุ่มยืนยันสำหรับการกรอกข้อมูล 7. ผลลัพธ์จากการกดยืนยันเป็น ช่องข้อความพารากราฟยาวๆเป็นรูปแบบเอกสาร 8. ปุ่มยืนยันเอกสาร 9. เมื่อยืนยันเอกสารเสร็จจะมีไอคอนdownload ของ 3 เอกสารขึ้นมา 10. progression bar สักที่ เอาไว้โชว์ขั้นตอนโดยแสดงผลแบบ realtime เช่น ถ้ากรอกชื่อแล้วขึ้น 10% โดยสิ่งที่นับเป็น progression คือ  ชื่อ, การทำงาน, ส่วนประบกอบ, รูป,ปุ่มยืนยันแรก,ปุ่มยืนยันเอกสาร */}
          </AnimatePresence>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
