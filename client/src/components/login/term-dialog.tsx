import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type Props = {
  openTermsDialog: boolean;
  setOpenTermsDialog: (open: boolean) => void;
};

export const TermsDialog: React.FC<Props> = ({
  openTermsDialog,
  setOpenTermsDialog,
}) => {
  const handleAccept = () => {
    setOpenTermsDialog(false);
  };

  return (
    <Dialog open={openTermsDialog} onOpenChange={setOpenTermsDialog}>
      <DialogContent className='px-8'>
        <DialogDescription className='sr-only'></DialogDescription>
        <DialogHeader>
          <DialogTitle className='text-center'>
            เงื่อนไขการให้บริการ
          </DialogTitle>
        </DialogHeader>
        <div className='max-h-[60vh] space-y-4 overflow-y-auto px-2 text-sm leading-relaxed text-muted-foreground'>
          <p className='text-justify'>
            {'    '}การขอความยินยอม ใช้ข้อมูลส่วนบุคคล
            สำหรับการออกแบบและพัฒนาต้นแบบผลิตภัณฑ์ และ
            เปิดเผยความเป็นไปได้ของตลาดของทีม CONFORMITYPE
            ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562
            ซึ่งมีผลบังคับใช้เมื่อวันที่ 1 มิถุนายน 2565 ทีม CONFORMITYPE
            ให้ความสำคัญอย่างยิ่งต่อการคุ้มครองข้อมูลส่วนบุคคลและการปฏิบัติตามกฎหมายคุ้มครองข้อมูลส่วนบุคคล
            เพื่อให้เจ้าของข้อมูลเชื่อมั่นว่า ทีม CONFORMITYPE
            จะดูแลรักษาข้อมูลส่วนบุคคลและจัดให้มีมาตรการรักษาความมั่นคงปลอดภัยที่เหมาะสม
            จึงขอใช้ข้อมูลส่วนบุคคลที่ท่านตอบแบบสอบถามไว้เพื่อวัตถุประสงค์
            ดังต่อไปนี้
            <br />
            1.
            เพื่อจัดทำรายชื่อหรือเอกสารสำหรับประกอบการประชุมและพัฒนาและทดสอบผลิตภัณฑ์ต้นแบบจากทีม
            CONFORMITYPE <br />
            2. เพื่อประมวลผลและจัดทำรายงานสถิติตัวอย่างกลุ่มผู้ใช้งานเบื้องต้น{' '}
            <br />
            3. เพื่อติดต่อประสานงานและแจ้งข้อมูลข่าวสารให้แก่ทีม CONFORMITYPE
            และบุคคลหรือบริษัทที่ต้องการทดสอบผลิตภัณฑ์ต้นแบบของทีม CONFORMITYPE
            รับทราบ <br />
            4. เพื่อประกอบการเบิกค่าใช้จ่ายในการทดสอบตลาด ทั้งนี้ ทีม
            CONFORMITYPE จะจัดเก็บข้อมูลของท่านเป็นความลับ
            และเปิดเผยเท่าที่จำเป็นสำหรับสำหรับการออกแบบและพัฒนาต้นแบบผลิตภัณฑ์
            และ เปิดเผยความเป็นไปได้ของตลาด เท่านั้น
          </p>
        </div>
        <DialogFooter>
          <section className='mt-2 flex w-full items-center justify-between'>
            <label className='flex cursor-pointer items-center'>
              <Checkbox id='accept-terms' />
              <span className='ml-2'>ยินยอม</span>
            </label>
            <Button onClick={handleAccept}>ยอมรับและดำเนินการต่อ</Button>
          </section>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
