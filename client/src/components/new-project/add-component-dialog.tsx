import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Props = {
  newComponentName: string;
  setNewComponentName: (value: string) => void;
  selectedTerminology: string;
  setSelectedTerminology: (value: string) => void;
  showError: boolean;
  setShowError: (value: boolean) => void;
  handleAddComponent: () => void;
  MOCK_STANDARD_TERMINOLOGY: { [key: string]: string[] };
};

export const AddDialogComponent: React.FC<Props> = ({
  newComponentName,
  setNewComponentName,
  selectedTerminology,
  setSelectedTerminology,
  showError,
  setShowError,
  handleAddComponent,
  MOCK_STANDARD_TERMINOLOGY,
}) => {
  const [open, setOpen] = useState(false);

  const handleConfirm = () => {
    handleAddComponent();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant='outline'>Add Component</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add new component</DialogTitle>
        </DialogHeader>
        <div className='space-y-4'>
          <div>
            <Label>Component name</Label>
            <Input
              value={newComponentName}
              onChange={(e) => {
                setNewComponentName(e.target.value);
                setShowError(false);
              }}
            />
          </div>
          {MOCK_STANDARD_TERMINOLOGY[newComponentName] ? (
            <div>
              <Label>Standard Terminology</Label>
              <select
                className='w-full rounded border p-2'
                value={selectedTerminology}
                onChange={(e) => setSelectedTerminology(e.target.value)}
              >
                <option value=''>select</option>
                {MOCK_STANDARD_TERMINOLOGY[newComponentName].map((term) => (
                  <option key={term} value={term}>
                    {term}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            newComponentName &&
            showError && (
              <div className='text-destructive text-sm'>
                Data not found in database
              </div>
            )
          )}
        </div>
        <DialogFooter>
          <Button onClick={handleConfirm} disabled={!selectedTerminology}>
            confirm
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
