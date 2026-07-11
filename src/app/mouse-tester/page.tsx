import React from 'react';
import AppLayout from '@/components/AppLayout';
import MouseTesterClient from './components/MouseTesterClient';

export default function MouseTesterPage() {
  return (
    <AppLayout showFooter={false}>
      <MouseTesterClient />
    </AppLayout>
  );
}