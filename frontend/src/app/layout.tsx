import type { Metadata } from 'next';
import "./globals.css";
import Navbar from "../components/Navbar";
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'Stream AI | Next-Gen Real-time Infrastructure',
  description: 'The real-time messaging infrastructure built for the next generation of scale.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased font-sans bg-[#030610] text-white selection:bg-cyan-400 selection:text-black min-h-screen flex flex-col overflow-x-hidden">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#0B0F19',
              color: '#fff',
              border: '1px solid rgba(34,211,238,0.25)',
              borderRadius: '12px',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#22d3ee', secondary: '#030610' },
            },
            error: {
              iconTheme: { primary: '#f87171', secondary: '#030610' },
            },
          }}
        />
        <Navbar />
        <main className="flex-1 relative overflow-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}