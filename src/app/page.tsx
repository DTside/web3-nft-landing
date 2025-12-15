"use client";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Roadmap from "../components/Roadmap";
import Team from "../components/Team";
import { useWeb3 } from "../hooks/useWeb3";

export default function Home() {
  const web3 = useWeb3();

  return (
    <main className="min-h-screen bg-background text-white selection:bg-primary selection:text-white pb-20">
      {/* Передаем функцию подключения и адрес в шапку */}
      <Header onConnect={web3.connect} address={web3.address} />
      
      {/* Передаем всю логику Web3 в Hero секцию для кнопки Mint */}
      <Hero web3={web3} />
      
      <Roadmap />
      <Team />
    </main>
  );
}