import React from 'react';
import AppLayout from '@/components/AppLayout';
import HomeHero from './components/HomeHero';
import DeviceDetectionPanel from './components/DeviceDetectionPanel';
import FeatureGrid from './components/FeatureGrid';
import PlatformStats from './components/PlatformStats';
import RecentActivity from './components/RecentActivity';

export default function HomePage() {
  return (
    <AppLayout>
      <div className="space-y-10">
        <HomeHero />
        <DeviceDetectionPanel />
        <FeatureGrid />
        <PlatformStats />
        <RecentActivity />
      </div>
    </AppLayout>
  );
}