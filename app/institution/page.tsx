'use client';

import { useState } from 'react';
import { useAccount, useWriteContract } from 'wagmi';
import { ABI } from '@/lib/contractABI';
import { GraduationCap, Send, ClipboardCheck } from 'lucide-react';
import Link from 'next/link';

const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000"; // Placeholder

export default function InstitutionPage() {
  const { isConnected } = useAccount();
  const [formData, setFormData] = useState({
    student: '',
    courseName: '',
    major: '',
    grade: '',
    metadataURI: ''
  });
  
  const { writeContract, isPending, isSuccess, error } = useWriteContract();

  const handleIssue = () => {
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: ABI,
      functionName: 'issueCertificate',
      args: [
        formData.student, 
        formData.courseName, 
        formData.major, 
        formData.grade, 
        formData.metadataURI || "ipfs://QmPlaceholder"
      ],
    });
  };

  return (
    <div className="container min-h-screen pt-10">
      <Link href="/" className="text-accent-secondary hover:underline mb-8 inline-block">← Orqaga</Link>
      
      <div className="max-w-3xl mx-auto animate-fade-in">
        <h1 className="text-4xl font-bold mb-2">Universitet Portali</h1>
        <p className="text-text-secondary mb-10">Talabalarga yangi diplomat va sertifikatlar taqdim etish.</p>

        {!isConnected ? (
          <div className="glass-panel p-8 text-center text-red-400">
            <p>Iltimos, avval hamyoningizni ulaming.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-panel p-8">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <ClipboardCheck className="text-accent-secondary" />
                Sertifikat Ma'lumotlari
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Talaba Wallet Manzili</label>
                  <input 
                    type="text" className="input-field" placeholder="0x..." 
                    value={formData.student}
                    onChange={(e) => setFormData({...formData, student: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Kurs Nomi</label>
                  <input 
                    type="text" className="input-field" placeholder="Masalan: Blockchain Development" 
                    value={formData.courseName}
                    onChange={(e) => setFormData({...formData, courseName: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Yo'nalish (Major)</label>
                  <input 
                    type="text" className="input-field" placeholder="Masalan: Computer Science" 
                    value={formData.major}
                    onChange={(e) => setFormData({...formData, major: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Bahosi (Grade)</label>
                  <input 
                    type="text" className="input-field" placeholder="Masalan: A, 100, Excellent" 
                    value={formData.grade}
                    onChange={(e) => setFormData({...formData, grade: e.target.value})}
                  />
                </div>
                
                <button 
                  onClick={handleIssue}
                  disabled={isPending}
                  className="btn-primary w-full mt-4"
                >
                  {isPending ? 'Yaratilmoqda...' : 'Sertifikatni Tasdiqlash va Mint qilish'}
                </button>
              </div>

              {isSuccess && <p className="mt-4 text-green-400 text-center">Sertifikat muvaffaqiyatli yaratildi!</p>}
              {error && <p className="mt-4 text-red-400 text-sm overflow-hidden text-ellipsis">Xatolik: {error.message}</p>}
            </div>

            <div className="glass-panel p-8 flex flex-col items-center justify-center text-center">
              <div className="relative mb-6">
                <GraduationCap size={120} className="text-accent-primary opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Send size={48} className="text-accent-secondary" />
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2">Immutable Sertifikat</h3>
              <p className="text-text-secondary text-sm">
                Har bir sertifikat blockchainda NFT sifatida saqlanadi. Bu uning haqiqiyligini 100% kafolatlaydi va dunyo miqyosida tan olinadi.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
