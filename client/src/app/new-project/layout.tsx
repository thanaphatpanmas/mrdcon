import { Metadata } from 'next';
import * as React from 'react';

export const metadata: Metadata = {
  title: 'New Project',
  description: '',
};

export default function NewProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
