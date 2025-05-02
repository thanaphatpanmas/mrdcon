import { Metadata } from 'next';
import * as React from 'react';

export const metadata: Metadata = {
  title: 'Project',
  description: '',
};

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
