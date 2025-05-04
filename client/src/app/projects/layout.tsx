import { Metadata } from 'next';
import * as React from 'react';

export const metadata: Metadata = {
  title: 'Projects',
  description: '',
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
