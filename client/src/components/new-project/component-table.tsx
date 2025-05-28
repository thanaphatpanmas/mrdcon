'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

type ComponentData = {
  name: string;
  terminology: string;
  confirmed: boolean;
};

type MergedComponentData = ComponentData & {
  source: 'detected' | 'manual';
};

type ComponentTableProps = {
  detectedComponents: ComponentData[];
  setDetectedComponents: (data: ComponentData[]) => void;
  components: ComponentData[];
  setComponents: (data: ComponentData[]) => void;
};

export const ComponentTable: React.FC<ComponentTableProps> = ({
  detectedComponents,
  setDetectedComponents,
  components,
  setComponents,
}) => {
  const mergedData: MergedComponentData[] = [
    ...detectedComponents.map((comp) => ({
      ...comp,
      source: 'detected' as const,
    })),
    ...components.map((comp) => ({ ...comp, source: 'manual' as const })),
  ];

  const handleCheckboxChange = (
    index: number,
    source: 'detected' | 'manual',
    checked: boolean,
  ) => {
    if (source === 'detected') {
      const updated = [...detectedComponents];
      updated[index] = { ...updated[index], confirmed: checked };
      setDetectedComponents(updated);
    } else {
      const updated = [...components];
      const manualIndex = index - detectedComponents.length;
      updated[manualIndex] = { ...updated[manualIndex], confirmed: checked };
      setComponents(updated);
    }
  };

  return (
    <Card className='md:col-span-2'>
      <CardHeader>
        <CardTitle>All Component</CardTitle>
      </CardHeader>
      <CardContent className='h-10 space-y-4 overflow-y-auto'>
        {mergedData.length === 0 ? (
          <div className='text-muted-foreground text-sm'>
            No related components found in the image.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Component Name</TableHead>
                <TableHead>Standard Terminology</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Confirm</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mergedData.map((comp, index) => (
                <TableRow key={index}>
                  <TableCell>{comp.name}</TableCell>
                  <TableCell>{comp.terminology}</TableCell>
                  <TableCell className='text-muted-foreground capitalize'>
                    {comp.source === 'detected'
                      ? 'AI detected'
                      : 'Add it yourself'}
                  </TableCell>
                  <TableCell>
                    <Checkbox
                      checked={comp.confirmed}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          index,
                          comp.source,
                          Boolean(checked),
                        )
                      }
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
};
