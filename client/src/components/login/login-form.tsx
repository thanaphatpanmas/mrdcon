import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

import { TermsDialog } from '@/components/login/term-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { loginUser } from '@/app/api/auth/route';

export const LoginForm = ({ onSwitch }: { onSwitch: () => void }) => {
  const router = useRouter();
  const [openTermsDialog, setOpenTermsDialog] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { access_token } = await loginUser(form.email, form.password);
      localStorage.setItem('token', access_token);
      toast.success('เข้าสู่ระบบสำเร็จ');
      router.push('/project');
    } catch (error) {
      const errorMessage =
        error && typeof error === 'object' && 'message' in error
          ? (error as { message: string }).message
          : 'เกิดข้อผิดพลาด';
      toast.error(errorMessage || 'เข้าสู่ระบบไม่สำเร็จ');
    }
  };

  return (
    <div className='flex flex-col gap-6'>
      <Card>
        <CardHeader className='text-center'>
          <CardTitle className='text-xl'>ยินดีต้อนรับกลับมา</CardTitle>
        </CardHeader>
        <CardContent>
          <form className='grid gap-6' onSubmit={handleLogin}>
            <section className='grid gap-6'>
              <article className='grid gap-3'>
                <Label htmlFor='email'>อีเมล</Label>
                <Input
                  id='email'
                  type='email'
                  placeholder='name@example.com'
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </article>
              <article className='grid gap-3'>
                <div className='flex items-center'>
                  <Label htmlFor='password'>รหัสผ่าน</Label>
                  <a
                    href=''
                    className='ml-auto text-sm underline-offset-4 hover:underline'
                  >
                    ลืมรหัสผ่าน?
                  </a>
                </div>
                <Input
                  id='password'
                  type='password'
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </article>
              <Button
                type='submit'
                className='animate-fade-in w-full transition-transform duration-300 hover:scale-105 hover:shadow-lg'
              >
                เข้าสู่ระบบ
              </Button>
            </section>
            <section className='text-center text-sm'>
              ยังไม่มีบัญชี?{' '}
              <button
                onClick={onSwitch}
                type='button'
                className='text-blue-500 underline underline-offset-4'
              >
                สมัครสมาชิก
              </button>
            </section>
          </form>
        </CardContent>
      </Card>
      <span
        onClick={() => setOpenTermsDialog(true)}
        className='cursor-pointer text-center text-xs text-muted-foreground underline underline-offset-4 hover:text-primary'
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

/* <section className="flex flex-col gap-4">
    <Button variant="outline" className="w-full">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path
          d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
          fill="currentColor"
        />
      </svg>
      เข้าสู่ระบบด้วย Google
    </Button>
  </section>
  <section className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
    <span className="bg-card text-muted-foreground relative z-10 px-2">
      หรือเข้าสู่ระบบด้วยวิธีอื่น
    </span>
  </section> */
