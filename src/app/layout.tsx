import type { Metadata } from 'next';
import type React from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Busca de Garantia | Intelbras',
  description: 'Pesquise informações de garantia por código ou nome do produto com nossa interface cyberpunk',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-neon-black text-neon-green antialiased transition-all duration-300">
        <div className="relative min-h-screen overflow-hidden">
          {/* Animated background effect */}
          <div className="fixed inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-black via-neon-black-light to-neon-black opacity-95" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-neon-green/3 rounded-full blur-3xl animate-pulse duration-[6s]" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-green/3 rounded-full blur-3xl animate-pulse duration-[8s]" />
          </div>
          {/* Content */}
          <div className="relative z-10">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
