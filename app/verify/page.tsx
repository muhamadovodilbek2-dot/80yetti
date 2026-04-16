'use client';

import { useState } from 'react';
import { Search, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function SearchVerify() {
  const [query, setQuery] = useState('');

  return (
    <div className="container min-h-screen pt-20">
      <Link href="/" className="text-accent-secondary hover:underline mb-8 inline-block">← Orqaga</Link>
      
      <div className="max-w-2xl mx-auto text-center animate-fade-in">
        <ShieldCheck size={64} className="text-accent-primary mx-auto mb-6" />
        <h1 className="text-4xl font-bold mb-4">Sertifikatni Tekshirish</h1>
        <p className="text-text-secondary mb-10">
          Sertifikatning haqiqiyligini tekshirish uchun uning ID raqamini kiriting.
        </p>

        <div className="glass-panel p-4 flex gap-4">
          <input 
            type="text" 
            placeholder="Sertifikat ID (Masalan: 0, 1, 2...)" 
            className="input-field mb-0"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Link href={`/verify/${query}`} className="btn-primary whitespace-nowrap">
            <Search size={20} />
            <span>Tekshirish</span>
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 text-left">
          <div className="glass-panel p-6">
            <h3 className="font-bold mb-2">ID nima?</h3>
            <p className="text-sm text-text-secondary">Har bir diplom blockchainda o'zining noyob tartib raqamiga (Token ID) ega.</p>
          </div>
          <div className="glass-panel p-6">
            <h3 className="font-bold mb-2">Nega blockchain?</h3>
            <p className="text-sm text-text-secondary">Blockchain dagi ma'lumotni hech kim o'chira olmaydi yoki tahrirlay olmaydi.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
