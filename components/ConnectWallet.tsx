'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { LogIn, LogOut, Wallet } from 'lucide-react';

export default function ConnectWallet() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  if (isConnected) {
    return (
      <div className="flex gap-4">
        <div className="glass-panel px-4 py-2 flex items-center gap-2">
          <Wallet size={18} className="text-accent-secondary" />
          <span className="text-sm font-medium">
            {address?.slice(0, 6)}...{address?.slice(-4)}
          </span>
        </div>
        <button onClick={() => disconnect()} className="btn-secondary flex items-center gap-2">
          <LogOut size={18} />
          <span>Chiqish</span>
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => connect({ connector: connectors[0] })}
      className="btn-primary"
    >
      <LogIn size={18} />
      <span>Hamyonni ulash</span>
    </button>
  );
}
