'use client';

import { useReadContract } from 'wagmi';
import { ABI } from '@/lib/contractABI';
import { ShieldCheck, ShieldAlert, Award, User, GraduationCap, Calendar, Hash } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000"; // Placeholder

export default function VerificationPage() {
  const { id } = useParams();
  
  const { data, isError, isLoading } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: 'getCertificate',
    args: [BigInt(id as string)],
  });

  if (isLoading) {
    return (
      <div className="container min-h-screen flex items-center justify-center">
        <div className="text-center">
          <GraduationCap size={64} className="text-accent-primary animate-bounce mx-auto mb-4" />
          <p className="text-text-secondary">Blockchaindan ma'lumotlar o'qilmoqda...</p>
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="container min-h-screen pt-20 text-center">
        <ShieldAlert size={80} className="text-red-500 mx-auto mb-6" />
        <h1 className="text-3xl font-bold mb-4">Sertifikat Topilmadi</h1>
        <p className="text-text-secondary mb-10">Kiritilgan ID bo'yicha hech qanday ma'lumot mavjud emas yoki u hali blockchainda tasdiqlanmagan.</p>
        <Link href="/" className="btn-primary">Asosiy Sahifaga Qaytish</Link>
      </div>
    );
  }

  const certificate = data as any;

  return (
    <div className="container min-h-screen pt-10">
      <Link href="/" className="text-accent-secondary hover:underline mb-8 inline-block">← Orqaga</Link>
      
      <div className="max-w-4xl mx-auto animate-fade-in">
        <div className={`glass-panel p-1 border-t-8 ${certificate.isValid ? 'border-green-500' : 'border-red-500'}`}>
          <div className="bg-bg-color p-8 md:p-12">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Award className="text-accent-primary" />
                  <span className="uppercase tracking-widest text-sm font-semibold opacity-60">Raqamli Diplom</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold">{certificate.courseName}</h1>
              </div>
              <div className="text-center">
                {certificate.isValid ? (
                  <div className="flex flex-col items-center">
                    <ShieldCheck size={64} className="text-green-500 mb-2" />
                    <span className="text-green-400 font-bold">HAQIQIY</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <ShieldAlert size={64} className="text-red-500 mb-2" />
                    <span className="text-red-400 font-bold">BEKOR QILINGAN</span>
                  </div>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 mb-12">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-accent-primary/10 p-3 rounded-full">
                    <User className="text-accent-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary uppercase">Talaba</p>
                    <p className="font-bold text-lg">{certificate.student}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-accent-primary/10 p-3 rounded-full">
                    <GraduationCap className="text-accent-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary uppercase">Yo'nalish</p>
                    <p className="font-bold text-lg">{certificate.major}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-accent-primary/10 p-3 rounded-full">
                    <Calendar className="text-accent-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary uppercase">Berilgan Sana</p>
                    <p className="font-bold text-lg">{new Date(Number(certificate.issueDate) * 1000).toLocaleDateString('uz-UZ')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-accent-primary/10 p-3 rounded-full">
                    <Hash className="text-accent-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary uppercase">Sertifikat ID</p>
                    <p className="font-bold text-lg">#{id}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 bg-white/5 text-sm">
              <p className="text-text-secondary mb-2">Blockchain Isboti (Proof of Authenticity):</p>
              <p className="font-mono break-all text-accent-secondary">
                {CONTRACT_ADDRESS}:{id}
              </p>
            </div>

            <div className="mt-12 text-center text-text-secondary italic text-sm">
              Ushbu hujjat blockchain tarmog'ida muhrlangan va haqiqiyligi matematik isbotlangan.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
