"use client"

import { discount } from "../app/assets";
import Image from "next/image";
import { useRouter } from "next/navigation";

const Hero = () => {
  const router = useRouter()

  const handleSignup = () => {
    router.push('/signup')
  }

  const handleExplore = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
  }

  return <>
    <div className="absolute bg-blue-gradient z-[10] h-[300px] w-[300px] top-96 right-32 blur-[120px] rounded-full opacity-30">
    </div>
    <div className="absolute bg-blue-gradient z-[10] h-[200px] w-[200px] top-24 left-32 blur-[100px] rounded-full opacity-20">
    </div>
    <section id="home" className="flex md:flex-row flex-col relative z-0 mb-32 w-full sm:py-24 py-12">
      <div
        className="flex flex-col relative sm:px-16 px-6 w-full mt-24 items-center max-w-7xl"
      >
        
        <div className="flex flex-row justify-center items-center w-full">
          <h1 className="text-center font-inter font-semibold text-5xl sm:text-6xl lg:text-7xl text-white leading-tight tracking-tight">
            Smart investing,
            <br />
            <span className="text-gradient">simplified</span>
          </h1>
        </div>
        <p className="font-inter font-normal text-white/60 text-base sm:text-lg leading-relaxed max-w-2xl mt-6 text-center">
          Get instant, data-driven analysis for any stock. Make confident investment decisions with AI that understands the markets.
        </p>
        <div className="flex flex-row justify-center items-center mt-10 gap-4">
          <button onClick={handleSignup} className="bg-white text-black px-6 py-3 rounded-lg font-medium text-sm transition-all hover:bg-white/90">Get started</button>
          <button onClick={handleExplore} className="bg-white/5 text-white px-6 py-3 rounded-lg font-medium text-sm border border-white/10 transition-all hover:bg-white/10">Explore now</button>
        </div>
      </div>
    </section>
  </>
}

export default Hero;
