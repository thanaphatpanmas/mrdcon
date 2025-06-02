'use client';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import { LoginForm } from '@/components/login/login-form';
import { RegisterForm } from '@/components/login/register-form';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  return (
    <main className='flex min-h-svh flex-col items-center justify-center bg-muted'>
      <section className='mb-12 flex w-full max-w-sm flex-col gap-6'>
        {/* <Link
          href=''
          className='flex items-center gap-2 self-center text-2xl font-medium'
        >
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
          MRDCON
        </Link> */}
        <section
          className='relative mx-auto w-full max-w-xs md:max-w-sm lg:max-w-md'
          style={{ height: '180px' }}
        >
          <Image
            src='/images/icon.png'
            alt='Prototype'
            fill
            className='mt-12 rounded-md object-contain'
            priority
          />
        </section>
        <AnimatePresence mode='wait'>
          <motion.div
            key={isLogin ? 'login' : 'register'}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {isLogin ? (
              <LoginForm onSwitch={() => setIsLogin(false)} />
            ) : (
              <RegisterForm onSwitch={() => setIsLogin(true)} />
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      <footer className='absolute bottom-4 text-base text-gray-500'>
        © {new Date().getFullYear()} by{' '}
        <Link href='' className='font-medium text-blue-500 hover:underline'>
          CONFORMITYPE
        </Link>
      </footer>
    </main>
  );
}
