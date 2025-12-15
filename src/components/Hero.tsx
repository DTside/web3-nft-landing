"use client";
import { motion } from "framer-motion";
import { MintStatus } from "@/hooks/useWeb3";

// Описываем типы пропсов
interface HeroProps {
  web3: {
    address: string | null;
    status: MintStatus;
    connect: () => void;
    mint: () => void;
    isProcessing: boolean;
  };
}

export default function Hero({ web3 }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Анимированный текст слева */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left"
        >
          <div className="inline-block px-4 py-1.5 mb-6 border border-primary/30 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase">
            Public Mint is Live
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
            COLLECT THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              DIGITAL FUTURE
            </span>
          </h1>
          
          <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto md:mx-0">
            Join the exclusive NeoNFT collection. 10,000 unique cyberpunk avatars living on the Ethereum blockchain.
          </p>

          <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
            <div className="font-mono text-xl">
              <span className="text-gray-400">Minted: </span>
              <span className="text-white font-bold">450</span>
              <span className="text-gray-600"> / 1000</span>
            </div>
            <div className="w-48 h-2 bg-surface rounded-full overflow-hidden border border-white/5">
              <div className="h-full bg-primary w-[45%] shadow-[0_0_10px_rgba(124,58,237,0.5)]" />
            </div>
          </div>

          <div className="relative w-full md:w-auto">
            <button 
              onClick={web3.address ? web3.mint : web3.connect}
              disabled={web3.isProcessing}
              className={`w-full md:w-auto px-8 py-4 font-display font-bold text-lg rounded-xl transition-all duration-300 shadow-lg
                ${web3.isProcessing 
                  ? "bg-surface text-gray-400 border border-white/10 cursor-wait"
                  : web3.address 
                    ? "bg-primary hover:bg-primary-glow text-white hover:scale-105 shadow-primary/30" 
                    : "bg-white text-black hover:bg-gray-200"
                }`}
            >
              {web3.isProcessing ? "PROCESSING..." : web3.address ? "MINT NOW" : "CONNECT WALLET"}
            </button>

            {/* Сообщения об успехе/ошибке */}
            {web3.status === 'success' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="absolute top-full mt-4 left-0 right-0 p-3 bg-green-500/10 border border-green-500 text-green-400 rounded-lg text-sm text-center"
              >
                🎉 Successfully Minted! Check OpenSea.
              </motion.div>
            )}
            
            {web3.status === 'error' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="absolute top-full mt-4 left-0 right-0 p-3 bg-red-500/10 border border-red-500 text-red-400 rounded-lg text-sm text-center"
              >
                ❌ Transaction Failed. Insufficient Gas.
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Анимированная картинка справа */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500 animate-pulse"></div>
          <div className="relative bg-surface border border-white/10 rounded-2xl p-4 overflow-hidden aspect-square flex items-center justify-center">
            <div className="w-full h-full bg-gradient-to-br from-gray-800 to-black rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                <span className="font-display text-6xl text-white/10 font-bold rotate-[-15deg]">?</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}