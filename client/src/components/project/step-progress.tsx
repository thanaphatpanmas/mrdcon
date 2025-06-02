import clsx from 'clsx';
import { motion } from 'framer-motion';
import { CheckCircle, Circle } from 'lucide-react';

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface Step {
  label: string;
  done: boolean;
  current: boolean;
}

interface Props {
  steps: Step[];
}

export const getStepStates = (
  name: string,
  functions: string[],
  components: string[],
  image: File | null,
  inputConfirmed: boolean,
  docConfirmed: boolean,
) => {
  const stepConditions = [
    !!name,
    functions.some((f) => f.trim() !== ''),
    components.some((c) => c.trim() !== ''),
    !!image,
    inputConfirmed,
    docConfirmed,
  ];

  const labels = [
    'ชื่อโปรเจกต์',
    'ฟังก์ชัน',
    'ส่วนประกอบ',
    'อัปโหลดรูป',
    'ยืนยันข้อมูล',
    'ยืนยันเอกสาร',
  ];

  let currentStepIndex = -1;
  for (let i = 0; i < stepConditions.length; i++) {
    if (!stepConditions[i]) {
      currentStepIndex = i;
      break;
    }
  }

  if (currentStepIndex === -1) {
    currentStepIndex = stepConditions.length - 1;
  }

  const steps = labels.map((label, idx) => ({
    label,
    done: stepConditions[idx],
    current: idx === currentStepIndex,
  }));

  return steps;
};

export const StepProgress = ({ steps }: Props) => {
  return (
    <TooltipProvider>
      <section className='relative flex w-full items-start justify-between'>
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            className='relative z-10 flex flex-1 flex-col items-center'
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: idx * 0.1 }}
          >
            {/* เส้นซ้าย */}
            {idx > 0 && (
              <motion.div
                className='absolute left-0 right-[calc(50%+12px)] top-[12px] h-1 overflow-hidden'
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                style={{
                  transformOrigin: 'right',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  className={clsx('size-full', {
                    'bg-green-500': step.done,
                    'bg-blue-500': step.current && !step.done,
                    'bg-gray-300': !step.done,
                  })}
                />
              </motion.div>
            )}

            {/* วงกลมสถานะ */}

            <Tooltip>
              <TooltipTrigger asChild>
                <motion.section
                  layout
                  className={clsx(
                    'z-10 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2',
                    {
                      'border-green-500 bg-green-500 text-white': step.done,
                      'border-blue-500 bg-white text-blue-500':
                        step.current && !step.done,
                      'border-gray-300 bg-white text-gray-400':
                        !step.done && !step.current,
                    },
                  )}
                  initial={{ scale: 0.8, opacity: 0.6 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 20,
                    delay: idx * 0.1,
                  }}
                  whileHover={{ scale: 1.1 }}
                >
                  {step.done ? (
                    <motion.div
                      key='check'
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <CheckCircle size={16} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key='circle'
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Circle size={12} />
                    </motion.div>
                  )}
                </motion.section>
              </TooltipTrigger>
              <TooltipContent side='top'>
                <p>
                  {step.done
                    ? 'เสร็จแล้ว'
                    : step.current
                      ? 'ขั้นตอนปัจจุบัน'
                      : 'ยังไม่ถึงขั้นตอนนี้'}
                </p>
              </TooltipContent>
            </Tooltip>
            {/* ข้อความ label */}
            <motion.span
              className='mt-1 w-full text-center text-xs text-gray-700'
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              {step.label}
            </motion.span>

            {/* เส้นขวา */}
            {idx < steps.length - 1 && (
              <motion.div
                className='absolute left-[calc(50%+12px)] right-0 top-[12px] h-1 overflow-hidden'
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                style={{
                  transformOrigin: 'left',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  className={clsx('size-full', {
                    'bg-green-500': steps[idx + 1].done,
                    'bg-blue-500':
                      steps[idx + 1].current && !steps[idx + 1].done,
                    'bg-gray-300': !steps[idx + 1].done || step.current,
                  })}
                />
              </motion.div>
            )}
          </motion.div>
        ))}
      </section>
    </TooltipProvider>
  );
};
