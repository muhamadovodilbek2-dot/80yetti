'use client';

import ConnectWallet from '@/components/ConnectWallet';
import { Search, ShieldCheck, GraduationCap, Share2, Database } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [tokenId, setTokenId] = useState('');

  return (
    <main>
      {/* Navigation */}
      <nav className="glass-panel sticky top-4 mx-4 md:mx-auto max-w-6xl mt-4 px-6 py-4 flex justify-between items-center z-50">
        <Link href="/" className="flex items-center gap-2">
          <GraduationCap size={32} className="text-accent-primary" />
          <span className="text-2xl font-bold text-gradient">EduChain</span>
        </Link>
        
        <div className="hidden md:flex gap-8 font-medium">
          <Link href="/verify" className="hover:text-accent-primary transition-colors">Tekshirish</Link>
          <Link href="/institution" className="hover:text-accent-primary transition-colors">Universitetlar</Link>
          <Link href="/student" className="hover:text-accent-primary transition-colors">Talabalar</Link>
          <Link href="/admin" className="hover:text-accent-primary transition-colors">Admin</Link>
        </div>

        <ConnectWallet />
      </nav>

      {/* Hero Section */}
      <section className="container text-center py-20 animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
          Kelajak Ta'limi <br />
          <span className="text-gradient">Blockchainda</span>
        </h1>
        <p className="text-text-secondary text-xl max-w-2xl mx-auto mb-10">
          Diplom va sertifikatlarni xavfsiz yarating, saqlang va haqiqiyligini dunyoning istalgan nuqtasidan soniyalarda tekshiring.
        </p>

        {/* Verification Search Area */}
        <div className="glass-panel p-2 flex max-w-lg mx-auto mb-16">
          <input 
            type="text" 
            placeholder="Sertifikat ID yoki Hash raqamini kiriting..." 
            className="flex-1 bg-transparent border-none text-white px-4 focus:outline-none"
            value={tokenId}
            onChange={(e) => setTokenId(e.target.value)}
          />
          <Link href={`/verify/${tokenId}`} className="btn-primary">
            <Search size={20} />
            <span>Tekshirish</span>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="glass-card">
            <ShieldCheck size={40} className="text-accent-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Immutable Haqiqiylik</h3>
            <p className="text-text-secondary">Blockchain texnologiyasi orqali ma'lumotlarni o'zgartirish yoki soxtalashtirish imkonsiz.</p>
          </div>
          <div className="glass-card">
            <Database size={40} className="text-accent-secondary mb-4" />
            <h3 className="text-xl font-bold mb-2">Markazsiz Saqlash</h3>
            <p className="text-text-secondary">Talabalar ma'lumotlari IPFS tarmog'ida markazsiz va xavfsiz holatda saqlanadi.</p>
          </div>
          <div className="glass-card">
            <Share2 size={40} className="text-accent-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Oson Ulashish</h3>
            <p className="text-text-secondary">Talabalar o'z yutuqlarini ish beruvchilarga birgina havola orqali taqdim etishlari mumkin.</p>
          </div>
        </div>
      </section>

      {/* Stats / Proof Section */}
      <section className="container py-20 border-t border-card-border">
        <div className="grid md:grid-cols-4 text-center gap-12">
          <div>
            <div className="text-4xl font-bold text-accent-secondary mb-1">100%</div>
            <div className="text-text-secondary">Xavfsiz</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-accent-primary mb-1">2s</div>
            <div className="text-text-secondary">Verification</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-accent-secondary mb-1">IPFS</div>
            <div className="text-text-secondary">Storage</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-accent-primary mb-1">Web3</div>
            <div className="text-text-secondary">Integrated</div>
          </div>
        </div>
      </section>

      <footer className="container py-10 text-center text-text-secondary border-t border-card-border">
        <p>&copy; 2026 EduChain. Barcha huquqlar himoyalangan. Azizbekce tomonidan yaratildi.</p>
      </footer>
    </main>
  );
}
