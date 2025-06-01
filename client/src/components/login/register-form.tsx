import { useState } from 'react';

import { TermsDialog } from '@/components/login/term-dialog';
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

export const RegisterForm = ({ onSwitch }: { onSwitch: () => void }) => {
  const [openTermsDialog, setOpenTermsDialog] = useState(false);
  return (
    <div className='flex flex-col gap-6'>
      <Card>
        <CardHeader className='text-center'>
          <CardTitle className='text-xl'>สมัครสมาชิก</CardTitle>
          <CardDescription className='sr-only'></CardDescription>
        </CardHeader>
        <CardContent>
          <form className='grid gap-6'>
            <section className='grid gap-6'>
              <article className='grid gap-3'>
                <Label htmlFor='name'>ชื่อ</Label>
                <Input id='name' type='name' placeholder='name' required />
              </article>
              <article className='grid gap-3'>
                <Label htmlFor='email'>อีเมล</Label>
                <Input
                  id='email'
                  type='email'
                  placeholder='name@example.com'
                  required
                />
              </article>
              <article className='grid gap-3'>
                <Label htmlFor='password'>รหัสผ่าน</Label>
                <Input
                  id='password'
                  type='password'
                  placeholder='*******'
                  required
                />
              </article>
              <Button
                type='submit'
                className='animate-fade-in w-full transition-transform duration-300 hover:scale-105 hover:shadow-lg'
              >
                สมัครสมาชิก
              </Button>
            </section>
            <section className='text-center text-sm'>
              กลับไปยัง{' '}
              <button
                onClick={onSwitch}
                className='text-blue-500 underline underline-offset-4'
              >
                เข้าสู่ระบบ
              </button>
            </section>
          </form>
        </CardContent>
      </Card>
      <span
        onClick={() => setOpenTermsDialog(true)}
        className='cursor-pointer text-balance text-center text-xs text-muted-foreground underline underline-offset-4 hover:text-primary'
      >
        เงื่อนไขการให้บริการ
        <br />
        และนโยบายความเป็นส่วนตัว
      </span>

      <TermsDialog
        openTermsDialog={openTermsDialog}
        setOpenTermsDialog={setOpenTermsDialog}
      />
    </div>
  );
};
