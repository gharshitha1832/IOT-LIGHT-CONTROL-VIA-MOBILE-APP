import React from 'react';
import { LabProvider, useLab } from './context/LabContext';
import Navbar from './components/Navbar';
import VirtualLabView from './components/VirtualLabView';
import CircuitView from './components/CircuitView';
import SensorMonitorView from './components/SensorMonitorView';
import CloudDashboardView from './components/CloudDashboardView';
import ExperimentGuideView from './components/ExperimentGuideView';
import LearnView from './components/LearnView';
import ReportView from './components/ReportView';
import SettingsView from './components/SettingsView';

function LabShell() {
  const { activeTab } = useLab();

  const renderView = () => {
    switch (activeTab) {
      case 'lab':
        return <VirtualLabView />;
      case 'circuit':
        return <CircuitView />;
      case 'monitor':
        return <SensorMonitorView />;
      case 'cloud':
        return <CloudDashboardView />;
      case 'guide':
        return <ExperimentGuideView />;
      case 'learn':
        return <LearnView />;
      case 'report':
        return <ReportView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <VirtualLabView />;
    }
  };

  return (
    <div className="lab-shell">
      <Navbar />
      <main className="main-content">{renderView()}</main>
    </div>
  );
}

export default function App() {
  return (
    <LabProvider>
      <LabShell />
    </LabProvider>
  );
}
