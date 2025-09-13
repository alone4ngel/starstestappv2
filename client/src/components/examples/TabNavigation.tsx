import { useState } from 'react';
import TabNavigation from '../TabNavigation';

export default function TabNavigationExample() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="bg-background min-h-screen relative">
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Active Tab: {activeTab}</h2>
        <p className="text-muted-foreground">Click tabs to see navigation in action</p>
      </div>
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}