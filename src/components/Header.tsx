"use client";

import { useState } from "react";
import { Wallet, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface HeaderProps {
  onConnect: () => void;
  address: string | null;
}

export default function Header({ onConnect, address }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const menuItems = ['About', 'Roadmap', 'Team', 'FAQ'];

  // Вспомогательный компонент для содержимого кнопки
  const ButtonContent = () => (
    address ? (
      <div className="flex items-center gap-2">
        {/* Зеленый индикатор */}
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
        <span className="font-mono">{address}</span>
      </div>
    ) : (
      <div className="flex items-center gap-2">
        <Wallet className="w-4 h-4" />
        <span>Connect Wallet</span>
      </div>
    )
  );

  return (
    <>
      <header className="fixed top-0 w-full z-50 border-b border-white/10 bg-background/80 backdrop-blur-md transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Логотип */}
          <div className="flex items-center gap-2 cursor-pointer z-50">
            <div className="w-8 h-8 bg-primary rounded-lg shadow-[0_0_15px_rgba(124,58,237,0.5)]"></div>
            <span className="font-display font-bold text-xl tracking-wider">
              NEO<span className="text-primary">NFT</span>
            </span>
          </div>

          {/* Desktop Навигация */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            {menuItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-primary transition-colors">
                {item}
              </a>
            ))}
          </nav>

          {/* Правая часть: Кнопка + Бургер */}
          <div className="flex items-center gap-4 z-50">
            {/* Desktop Кнопка */}
            <button 
              onClick={onConnect}
              className={`hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-all border
                ${address 
                  ? "bg-primary/10 border-primary text-primary cursor-default shadow-[0_0_10px_rgba(16,185,129,0.2)]" 
                  : "bg-white/5 border-white/10 hover:bg-primary hover:border-primary hover:shadow-[0_0_20px_rgba(124,58,237,0.4)]"
                }`}
            >
              <ButtonContent />
            </button>

            {/* Иконка мобильного меню */}
            <button 
              onClick={toggleMenu} 
              className="md:hidden p-2 text-gray-400 hover:text-white active:scale-95 transition"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

        </div>
      </header>

      {/* Мобильное меню (Шторка) */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center space-y-8"
          >
            {menuItems.map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-display font-bold text-white hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}

            {/* Mobile Кнопка */}
            <button 
              onClick={() => {
                onConnect();
                setIsMenuOpen(false);
              }}
              className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all border
                ${address 
                  ? "bg-primary/10 border-primary text-primary" 
                  : "bg-primary text-white border-primary shadow-[0_0_20px_rgba(124,58,237,0.4)]"
                }`}
            >
              <ButtonContent />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}