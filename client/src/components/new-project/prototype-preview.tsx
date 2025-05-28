import Image from 'next/image';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PrototypePreviewProps {
  image: File | null;
}

export const PrototypePreview: React.FC<PrototypePreviewProps> = ({
  image,
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Prototype Preview</CardTitle>
      </CardHeader>
      <CardContent className='relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md lg:aspect-[16/9]'>
        {image ? (
          <Image
            src={URL.createObjectURL(image)}
            alt='Uploaded'
            fill
            className='object-contain'
          />
        ) : (
          <div className='text-muted-foreground text-center text-sm'>
            There are no images yet.
            <br />
            Please add a prototype image.
          </div>
        )}
      </CardContent>
    </Card>
  );
};
