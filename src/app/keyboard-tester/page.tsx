import React from 'react';
import AppLayout from '@/components/AppLayout';
import KeyboardTesterClient from './components/KeyboardTesterClient';

export default function KeyboardTesterPage() {
  return (
    <AppLayout showFooter={false}>
      <KeyboardTesterClient />
    </AppLayout>
  );
}