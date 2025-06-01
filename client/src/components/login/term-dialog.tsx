import { Button } from '@/components/ui/button';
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
      <DialogContent>
        <DialogDescription className='sr-only'></DialogDescription>
        <DialogHeader>
          <DialogTitle>เงื่อนไขการให้บริการ</DialogTitle>
        </DialogHeader>
        <div className='max-h-[60vh] space-y-4 overflow-y-auto text-sm leading-relaxed text-muted-foreground'>
          <p>
            กรุณาอ่านเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัวก่อนใช้งานแอปพลิเคชันนี้
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias
            labore nihil quam esse odio, laboriosam delectus debitis ut iste
            tempora unde error quae reiciendis at nobis omnis optio praesentium
            magni!
          </p>
        </div>
        <DialogFooter>
          <Button onClick={handleAccept}>ยอมรับและดำเนินการต่อ</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
