import type { ReactNode } from 'react';
import { Document } from '@/views/layout';
import '../../globals.css';

export default function Layout({ children }: { children: ReactNode }) {
  return <Document locale="en">{children}</Document>;
}
