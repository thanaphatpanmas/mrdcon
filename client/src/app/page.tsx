import Link from 'next/link';
import '@/lib/env';

import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <main className='flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4 py-16 text-center'>
      <h1 className='text-4xl font-extrabold tracking-tight text-gray-800'>
        MRDCON
      </h1>

      <span className='mt-2 text-lg text-gray-500'>
        Medical Device Record Design CONtrol
      </span>

      {/* PAGE ACTIONS */}
      <section className='mt-6 flex flex-col gap-6'>
        <Button asChild variant='outline'>
          <Link href='/login'>Login</Link>
        </Button>
        <Button asChild variant='outline'>
          <Link href='/project'>Project</Link>
        </Button>
        <Button asChild variant='outline'>
          <Link href='/components'>Components</Link>
        </Button>
        <Button asChild variant='outline'>
          <Link href='/'>ข้อบ่งใช้</Link>
        </Button>
      </section>

      <footer className='absolute bottom-4 text-base text-gray-500'>
        © {new Date().getFullYear()} by{' '}
        <a href='/' className='font-medium text-blue-500 hover:underline'>
          CONFORMITYPE
        </a>
      </footer>
    </main>
  );
}
