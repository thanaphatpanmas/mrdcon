import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, DownloadIcon, Loader2, Minus, Plus } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import logger from '@/lib/logger';

import {
  getStepStates,
  StepProgress,
} from '@/components/project/step-progress';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { createProject } from '@/app/api/project/route';

const itemVariantsY = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const slideUpVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -30 },
};

interface NewProjectFormProps {
  containerVariants: import('framer-motion').Variants;
  itemVariants: import('framer-motion').Variants;
  onSwitch: () => void;
}

export const NewProjectForm = ({
  containerVariants,
  itemVariants,
  onSwitch,
}: NewProjectFormProps) => {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [name, setName] = useState('');
  const [functions, setFunctions] = useState(['']);
  const [components, setComponents] = useState(['']);
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');
  const [inputConfirmed, setInputConfirmed] = useState(false);
  const [docConfirmed, setDocConfirmed] = useState(false);
  const [resultText, setResultText] = useState('');
  const [loading, setLoading] = useState(false);

  const steps = getStepStates(
    name,
    functions,
    components,
    image,
    inputConfirmed,
    docConfirmed,
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleInputConfirm = async () => {
    if (!name || !functions || !components || !image) return;

    const text = `ชื่ออุปกรณ์: ${name}\n\nการทำงาน:\n${functions.join('\n')}\n\nส่วนประกอบ:\n${components.join('\n')}`;
    logger(text);
    setInputConfirmed(true);
    setLoading(true);

    try {
      const result = await createProject({
        name,
        functions: functions.filter((f) => f.trim() !== ''),
        components: components.filter((c) => c.trim() !== ''),
        image,
      });

      setResultText(result.doc);
      logger('สร้างโปรเจกต์สำเร็จ', result);
    } catch (error) {
      logger(error, 'สร้างโปรเจกต์ไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  };

  const addField = (list: string[], setList: (value: string[]) => void) => {
    setList([...list, '']);
  };

  const removeField = (
    index: number,
    list: string[],
    setList: (value: string[]) => void,
  ) => {
    if (list.length === 1) return;
    const newList = [...list];
    newList.splice(index, 1);
    setList(newList);
  };

  const updateField = (
    index: number,
    value: string,
    list: string[],
    setList: (value: string[]) => void,
  ) => {
    const newList = [...list];
    newList[index] = value;
    setList(newList);
  };

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    requestAnimationFrame(() => {
      textarea.style.height = 'auto';
      textarea.style.height = textarea.scrollHeight + 'px';
    });
  }, [resultText]);
  return (
    <motion.div
      initial='hidden'
      animate='show'
      exit='hidden'
      variants={containerVariants}
      className='mx-auto w-full max-w-2xl space-y-6'
    >
      <motion.div variants={itemVariants}>
        <StepProgress steps={steps} />
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>ข้อมูลโปรเจกต์</CardTitle>
          </CardHeader>
          <CardDescription className='sr-only'></CardDescription>
          <CardContent className='space-y-2'>
            {/* ชื่อ */}
            <section className='space-y-2'>
              <Label>ชื่อโปรเจกต์</Label>
              <Input
                defaultValue='untitled1'
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder='untitled1'
              />
            </section>

            {/* ฟังก์ชัน */}
            <section className='space-y-2'>
              <Label>ฟังก์ชันการทำงาน / การใช้งาน</Label>
              {functions.map((f, i) => (
                <div key={i} className='flex gap-2'>
                  <Input
                    value={f}
                    onChange={(e) =>
                      updateField(i, e.target.value, functions, setFunctions)
                    }
                    placeholder='e.g. อุปกรณ์ช่วยบันทึกข้อมูลการหายใจ'
                  />
                  {/* แสดงปุ่มลบ (-) สำหรับทุก field ยกเว้น field สุดท้าย */}
                  {functions.length > 1 && i !== functions.length - 1 && (
                    <Button
                      variant='outline'
                      className='animate-fade-in transition-transform duration-300 hover:scale-105'
                      onClick={() => removeField(i, functions, setFunctions)}
                    >
                      <Minus className='size-4' />
                    </Button>
                  )}
                  {/* แสดงปุ่มลบ (-) สำหรับ field สุดท้ายเมื่อมีมากกว่า 1 field */}
                  {functions.length > 1 && i === functions.length - 1 && (
                    <Button
                      variant='outline'
                      className='animate-fade-in transition-transform duration-300 hover:scale-105'
                      onClick={() => removeField(i, functions, setFunctions)}
                    >
                      <Minus className='size-4' />
                    </Button>
                  )}
                  {/* แสดงปุ่มเพิ่ม (+) เฉพาะที่ field สุดท้ายเท่านั้น */}
                  {i === functions.length - 1 && (
                    <Button
                      variant='outline'
                      className='animate-fade-in transition-transform duration-300 hover:scale-105'
                      onClick={() => addField(functions, setFunctions)}
                    >
                      <Plus className='size-4' />
                    </Button>
                  )}
                </div>
              ))}
            </section>

            {/* ส่วนประกอบ */}
            <section className='space-y-2'>
              <Label>ส่วนประกอบ</Label>
              {components.map((c, i) => (
                <div key={i} className='flex gap-2'>
                  <Input
                    value={c}
                    onChange={(e) =>
                      updateField(i, e.target.value, components, setComponents)
                    }
                    placeholder='e.g. มอเตอร์'
                  />
                  {/* แสดงปุ่มลบ (-) สำหรับทุก field ยกเว้น field สุดท้าย */}
                  {components.length > 1 && i !== components.length - 1 && (
                    <Button
                      variant='outline'
                      className='animate-fade-in transition-transform duration-300 hover:scale-105'
                      onClick={() => removeField(i, components, setComponents)}
                    >
                      <Minus className='size-4' />
                    </Button>
                  )}

                  {/* แสดงปุ่มลบ (-) สำหรับ field สุดท้ายเมื่อมีมากกว่า 1 field */}
                  {components.length > 1 && i === components.length - 1 && (
                    <Button
                      variant='outline'
                      className='animate-fade-in transition-transform duration-300 hover:scale-105'
                      onClick={() => removeField(i, components, setComponents)}
                    >
                      <Minus className='size-4' />
                    </Button>
                  )}

                  {/* แสดงปุ่มเพิ่ม (+) เฉพาะที่ field สุดท้ายเท่านั้น */}
                  {i === components.length - 1 && (
                    <Button
                      variant='outline'
                      className='animate-fade-in transition-transform duration-300 hover:scale-105'
                      onClick={() => addField(components, setComponents)}
                    >
                      <Plus className='size-4' />
                    </Button>
                  )}
                </div>
              ))}
            </section>

            {/* รูปต้นแบบ */}
            <section className='space-y-2'>
              <Label>รูปอุปกรณ์ / ต้นแบบ</Label>
              <Input type='file' onChange={handleFileChange} />
            </section>
          </CardContent>
        </Card>
      </motion.div>

      {/* พรีวิวรูปต้นแบบ */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>
              {imagePreview
                ? 'รูปภาพต้นแบบ'
                : 'ตัวอย่างรูปภาพต้นแบบในการอัปโหลด'}
            </CardTitle>
          </CardHeader>
          <CardDescription className='sr-only'></CardDescription>
          <CardContent className='space-y-2'>
            <AspectRatio
              ratio={16 / 9}
              className='shimmer-bg rounded-md bg-muted'
            >
              <Image
                src={imagePreview || '/images/new-project.png'}
                alt='Prototype'
                fill
                className='size-full rounded-md border-2 border-black object-fill shadow-md'
              />
            </AspectRatio>
          </CardContent>
        </Card>
      </motion.div>

      {/* ยืนยันรูปต้นแบบ */}
      {!inputConfirmed && imagePreview && (
        <motion.div
          variants={itemVariantsY}
          className='flex items-center justify-center'
        >
          <Button
            onClick={handleInputConfirm}
            className='animate-fade-in transition-transform duration-300 hover:scale-105 hover:shadow-lg'
          >
            ยืนยันข้อมูล
          </Button>
        </motion.div>
      )}

      {inputConfirmed && imagePreview && (
        <motion.div
          variants={itemVariantsY}
          className='flex items-center justify-center'
        >
          <Button
            onClick={handleInputConfirm}
            className='animate-fade-in transition-transform duration-300 hover:scale-105 hover:shadow-lg'
          >
            เปลี่ยนแปลงข้อมูล
          </Button>
        </motion.div>
      )}

      {/* ผลลัพธ์เอกสาร */}
      <AnimatePresence mode='wait'>
        {inputConfirmed &&
          (loading ? (
            <motion.div
              key='loading'
              variants={slideUpVariants}
              initial='hidden'
              animate='visible'
              exit='exit'
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className='flex items-center justify-center'
            >
              <Card className='size-fit'>
                <CardHeader className='flex items-center justify-center'>
                  <CardTitle>กำลังสร้างเอกสาร</CardTitle>
                </CardHeader>
                <CardContent className='flex items-center justify-center space-x-4'>
                  <Loader2 className='h-6 w-6 animate-spin text-muted-foreground' />
                  <span className='text-sm text-muted-foreground'>
                    กำลังสร้างเอกสาร โปรดรอสักครู่...
                  </span>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key='result'
              variants={slideUpVariants}
              initial='hidden'
              animate='visible'
              exit='exit'
            >
              <Card>
                <CardHeader>
                  <CardTitle>ตัวอย่างเอกสาร</CardTitle>
                </CardHeader>
                <CardContent className='space-y-4'>
                  {/* <Textarea
                    ref={textareaRef}
                    value={resultText}
                    readOnly
                  /> */}
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {resultText}
                  </ReactMarkdown>
                </CardContent>
              </Card>
            </motion.div>
          ))}
      </AnimatePresence>

      {/* ยืนยันเอกสาร */}
      {!docConfirmed && inputConfirmed && (
        <motion.div
          variants={itemVariantsY}
          className='flex items-center justify-center'
        >
          <Button
            onClick={() => setDocConfirmed(true)}
            className='animate-fade-in transition-transform duration-300 hover:scale-105 hover:shadow-lg'
          >
            ยืนยันเอกสาร
          </Button>
        </motion.div>
      )}

      {/* ไฟล์เอกสารสำหรับดาวน์โหลด */}
      {docConfirmed && (
        <motion.div variants={itemVariantsY} className='space-y-4'>
          <Card>
            <CardHeader>
              <CardTitle>สำเร็จ !</CardTitle>
            </CardHeader>
            <CardDescription className='sr-only'></CardDescription>
            <CardContent className='flex gap-4'>
              <Button
                variant='outline'
                className='animate-fade-in transition-transform duration-300 hover:scale-105 hover:shadow-lg'
              >
                <DownloadIcon className='mr-2' /> ดาวน์โหลดไฟล์ 1
              </Button>
              <Button
                variant='outline'
                className='animate-fade-in transition-transform duration-300 hover:scale-105 hover:shadow-lg'
              >
                <DownloadIcon className='mr-2' /> ดาวน์โหลดไฟล์ 2
              </Button>
              <Button
                variant='outline'
                className='animate-fade-in transition-transform duration-300 hover:scale-105 hover:shadow-lg'
              >
                <DownloadIcon className='mr-2' /> ดาวน์โหลดไฟล์ 3
              </Button>
            </CardContent>
          </Card>
          <Button
            variant='outline'
            className='animate-fade-in flex items-center justify-center gap-2 transition-transform duration-300 hover:scale-105'
            onClick={() => onSwitch()}
          >
            <ArrowLeft className='size-4' />
            ย้อนกลับ
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
};
