import { Header } from "@/sections/Header";
import { Hero } from "@/sections/Hero";
import { LogoTicker } from "@/sections/LogoTicker";
export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <Hero />
      <LogoTicker />

    </div>
  );
}