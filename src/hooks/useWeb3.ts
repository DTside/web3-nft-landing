import { useState } from 'react';

export type MintStatus = 'idle' | 'processing' | 'success' | 'error';

export const useWeb3 = () => {
  const [address, setAddress] = useState<string | null>(null);
  const [status, setStatus] = useState<MintStatus>('idle');
  
  // Симуляция подключения кошелька
  const connect = async () => {
    if (address) return;
    // Имитируем задержку сети
    await new Promise(r => setTimeout(r, 800));
    setAddress("0x71...3A");
  };

  // Симуляция минта (покупки NFT)
  const mint = async () => {
    if (!address) return;
    
    setStatus('processing');
    
    // Крутим спиннер 2.5 секунды
    await new Promise(r => setTimeout(r, 2500));

    // Рандом: 70% успех, 30% ошибка
    const isSuccess = Math.random() > 0.3;

    if (isSuccess) {
      setStatus('success');
    } else {
      setStatus('error');
    }

    // Сброс статуса через 3 секунды, чтобы попробовать снова
    setTimeout(() => {
        setStatus('idle');
    }, 3000);
  };

  return {
    address,
    status,
    connect,
    mint,
    isConnected: !!address,
    isProcessing: status === 'processing'
  };
};