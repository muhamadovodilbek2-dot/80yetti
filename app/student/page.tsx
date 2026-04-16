'use client';

import { useAccount, useReadContract, useReadContracts } from 'wagmi';
import { ABI } from '@/lib/contractABI';
import { Award, ExternalLink, Calendar, BookOpen, User } from 'lucide-react';
import Link from 'next/link';

const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000"; // Placeholder

export default function StudentPortfolio() {
  const { address, isConnected } = useAccount();

  // Read student's certificate IDs
  const { data: certIds } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: 'getStudentCertificates',
    args: [address as `0x${string}`],
  });

  return (
    <div className="container min-h-screen pt-10">
      <Link href="/" className="text-accent-secondary hover:underline mb-8 inline-block">← Orqaga</Link>
      
      <div className="animate-fade-in">
        <h1 className="text-4xl font-bold mb-2">Talaba Portfoliosi</h1>
        <p className="text-text-secondary mb-10">Sizning blockchainda tasdiqlangan barcha yutuqlaringiz bitta joyda.</p>

        {!isConnected ? (
          <div className="glass-panel p-12 text-center text-text-secondary">
            <p className="text-xl">O'z ma'lumotlaringizni ko'rish uchun hamyonni ulaming.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certIds && certIds.length > 0 ? (
              (certIds as any[]).map((id, index) => (
                <CertificateCard key={index} id={id} />
              ))
            ) : (
              <div className="col-span-full glass-panel p-12 text-center">
                <Award size={64} className="text-accent-primary opacity-20 mx-auto mb-4" />
                <p>Hozircha hech qanday sertifikat topilmadi.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function CertificateCard({ id }: { id: any }) {
  const { data: cert } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: 'getCertificate',
    args: [id],
  });

  if (!cert) return <div className="glass-card animate-pulse h-48"></div>;

  const diploma = cert as any;

  return (
    <div className="glass-card flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-4">
          <Award className="text-accent-secondary" />
          <span className={`text-xs px-2 py-1 rounded ${diploma.isValid ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
            {diploma.isValid ? 'Tasdiqlangan' : 'Bekor qilingan'}
          </span>
        </div>
        
        <h3 className="text-lg font-bold mb-1">{diploma.courseName}</h3>
        <p className="text-text-secondary text-sm mb-4">{diploma.major}</p>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <User size={14} className="text-accent-primary" />
            <span>{diploma.student.slice(0, 10)}...</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-accent-primary" />
            <span>{new Date(Number(diploma.issueDate) * 1000).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <BookOpen size={14} className="text-accent-primary" />
            <span>Bahosi: <span className="font-bold text-white">{diploma.grade}</span></span>
          </div>
        </div>
      </div>

      <Link 
        href={`/verify/${id}`} 
        className="mt-6 flex items-center justify-center gap-2 text-accent-secondary text-sm font-semibold hover:gap-3 transition-all"
      >
        <span>Batafsil ko'rish</span>
        <ExternalLink size={14} />
      </Link>
    </div>
  );
}
