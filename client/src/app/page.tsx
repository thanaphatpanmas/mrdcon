import { Stethoscope } from 'lucide-react';
import Link from 'next/link';
import '@/lib/env';

import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <main className='flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4 py-16 text-center'>
      <h1 className='flex items-center justify-center gap-2 text-4xl font-extrabold tracking-tight text-gray-800'>
        <Stethoscope className='size-8' />
        MRDCON
      </h1>

      <span className='mt-2 text-lg text-gray-500'>
        Medical Device Record Design CONtrol
      </span>

      {/* PAGE ACTIONS */}
      <section className='mt-8 flex flex-col gap-6'>
        <Button
          asChild
          className='animate-fade-in transition-transform duration-300 hover:scale-105 hover:shadow-lg'
        >
          <Link href='/login'>เข้าสู่ระบบ</Link>
        </Button>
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
