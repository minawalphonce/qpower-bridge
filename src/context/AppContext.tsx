import React, { createContext, useContext, useState } from 'react';
import DemoModal from '@/components/DemoModal';
import DownloadModal from '@/components/DownloadModal';

// Ra (the Konshu admin console) owns tenant signup/registration. Configure via
// VITE_RA_SIGNUP_URL per environment; falls back to the local dev URL.
const RA_SIGNUP_URL =
  (import.meta.env.VITE_RA_SIGNUP_URL as string) || 'http://localhost:5173/signup';

interface AppContextValue {
  openDemo: (product?: string) => void;
  openTrial: () => void;
  openDownload: (toolId?: string) => void;
  currency: string;
  setCurrency: (code: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside AppProvider');
  return ctx;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState('EUR');

  const [demoOpen, setDemoOpen] = useState(false);
  const [demoProduct, setDemoProduct] = useState('QPower EV Platform');

  const [downloadOpen, setDownloadOpen] = useState(false);
  const [downloadTool, setDownloadTool] = useState('ocpp');

  const openDemo = (product = 'QPower EV Platform') => {
    setDemoProduct(product);
    setDemoOpen(true);
  };

  const openTrial = () => {
    window.open(RA_SIGNUP_URL, '_blank', 'noopener,noreferrer');
  };

  const openDownload = (toolId = 'ocpp') => {
    setDownloadTool(toolId);
    setDownloadOpen(true);
  };

  return (
    <AppContext.Provider value={{ openDemo, openTrial, openDownload, currency, setCurrency }}>
      {children}
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} defaultProduct={demoProduct} />
      <DownloadModal isOpen={downloadOpen} onClose={() => setDownloadOpen(false)} defaultTool={downloadTool} />
    </AppContext.Provider>
  );
}
