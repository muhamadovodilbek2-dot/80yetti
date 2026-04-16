'use client';

import { useState } from 'react';
import { useAccount, useWriteContract } from 'wagmi';
import { ABI } from '@/lib/contractABI';
import { ShieldAlert, UserPlus, Trash2 } from 'lucide-react';
import Link from 'next/link';

const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000"; // Placeholder

export default function AdminPage() {
  const { address, isConnected } = useAccount();
  const [instAddress, setInstAddress] = useState('');
  const { writeContract, isPending, isSuccess, error } = useWriteContract();

  const handleAdd = () => {
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: ABI,
      functionName: 'addInstitution',
      args: [instAddress],
    });
  };

  return (
    <div className="container min-h-screen pt-10">
      <Link href="/" className="text-accent-secondary hover:underline mb-8 inline-block">← Orqaga</Link>
      
      <div className="max-w-2xl mx-auto animate-fade-in">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-text-secondary mb-10">Universitetlarni tizimga qo'shish va boshqarish.</p>

        {!isConnected ? (
          <div className="glass-panel p-8 text-center">
            <ShieldAlert size={48} className="text-yellow-500 mx-auto mb-4" />
            <p>Iltimos, avval hamyoningizni ulaming.</p>
          </div>
        ) : (
          <div className="glass-panel p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <UserPlus className="text-accent-primary" />
              Yangi Universitet Qo'shish
            </h2>
            
            <label className="block text-sm font-medium mb-2">Hamyon Manzili (Wallet Address)</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="0x..." 
              value={instAddress}
              onChange={(e) => setInstAddress(e.target.value)}
            />

            <button 
              onClick={handleAdd}
              disabled={isPending || !instAddress}
              className="btn-primary w-full disabled:opacity-50"
            >
              {isPending ? 'Yuborilmoqda...' : 'Universitetni Tasdiqlash'}
            </button>

            {isSuccess && <p className="mt-4 text-green-400">Universitet muvaffaqiyatli qo'shildi!</p>}
            {error && <p className="mt-4 text-red-400">Xatolik: {error.message}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
