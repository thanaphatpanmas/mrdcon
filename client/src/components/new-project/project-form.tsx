import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type Props = {
  product: string;
  setProduct: (value: string) => void;
  description: string;
  setDescription: (value: string) => void;
  handleImageChange: (file: File | null) => void;
};

export const ProjectForm: React.FC<Props> = ({
  product,
  setProduct,
  description,
  setDescription,
  handleImageChange,
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project information</CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        <div>
          <Label>Product</Label>
          <Input value={product} onChange={(e) => setProduct(e.target.value)} />
        </div>
        <div>
          <Label>Product Functional Description / Product Usage</Label>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className='max-h-48 overflow-auto'
          />
        </div>
        <div>
          <Label>Add a prototype image</Label>
          <Input
            type='file'
            accept='image/*'
            onChange={(e) => handleImageChange(e.target.files?.[0] ?? null)}
          />
        </div>
      </CardContent>
    </Card>
  );
};
