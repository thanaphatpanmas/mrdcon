'use client';

import { useState } from 'react';

import { AddDialogComponent } from '@/components/new-project/add-component-dialog';
import { ComponentTable } from '@/components/new-project/component-table';
import { ProjectForm } from '@/components/new-project/project-form';
import { PrototypePreview } from '@/components/new-project/prototype-preview';

const MOCK_STANDARD_TERMINOLOGY: { [key: string]: string[] } = {
  Button: ['Primary Button', 'Secondary Button'],
  Input: ['Text Field', 'Password Field'],
};

type ComponentData = {
  name: string;
  terminology: string;
  confirmed: boolean;
};
export default function NewProjectPage() {
  const [image, setImage] = useState<File | null>(null);
  const [product, setProduct] = useState('');
  const [description, setDescription] = useState('');
  const [detectedComponents, setDetectedComponents] = useState<ComponentData[]>(
    [],
  );
  const [components, setComponents] = useState<ComponentData[]>([]);

  // Dialog state
  const [newComponentName, setNewComponentName] = useState('');
  const [selectedTerminology, setSelectedTerminology] = useState('');
  const [showError, setShowError] = useState(false);

  // Mock AI: ตรวจจับ component จากชื่อไฟล์
  const mockDetectComponents = (fileName: string) => {
    const lower = fileName.toLowerCase();
    const result: ComponentData[] = [];

    if (lower.includes('button')) {
      result.push({
        name: 'Button',
        terminology: 'Primary Button',
        confirmed: false,
      });
    }
    if (lower.includes('input')) {
      result.push({
        name: 'Input',
        terminology: 'Text Field',
        confirmed: false,
      });
    }

    setDetectedComponents(result);
  };

  const handleImageChange = (file: File | null) => {
    setImage(file);
    if (file) {
      mockDetectComponents(file.name);
    } else {
      setDetectedComponents([]);
    }
  };

  const handleAddComponent = () => {
    const terms = MOCK_STANDARD_TERMINOLOGY[newComponentName];
    if (!terms) {
      setShowError(true);
      return;
    }

    setComponents([
      ...components,
      {
        name: newComponentName,
        terminology: selectedTerminology,
        confirmed: false,
      },
    ]);
    // Reset
    setNewComponentName('');
    setSelectedTerminology('');
    setShowError(false);
  };

  return (
    <main className='grid auto-rows-auto grid-cols-1 gap-4 p-6 md:grid-cols-2'>
      <PrototypePreview image={image} />

      <ProjectForm
        product={product}
        setProduct={setProduct}
        description={description}
        setDescription={setDescription}
        handleImageChange={handleImageChange}
      />

      <ComponentTable
        detectedComponents={detectedComponents}
        setDetectedComponents={setDetectedComponents}
        components={components}
        setComponents={setComponents}
      />

      <AddDialogComponent
        newComponentName={newComponentName}
        setNewComponentName={setNewComponentName}
        selectedTerminology={selectedTerminology}
        setSelectedTerminology={setSelectedTerminology}
        showError={showError}
        setShowError={setShowError}
        handleAddComponent={handleAddComponent}
        MOCK_STANDARD_TERMINOLOGY={MOCK_STANDARD_TERMINOLOGY}
      />
    </main>
  );
}
