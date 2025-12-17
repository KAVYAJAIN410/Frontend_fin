"use client"

import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

const CTA = () => {
  const router = useRouter();

  const handleTryNow = () => {
    router.push('/signup')
  }
  return <section
    className={`w-full flex justify-center items-center sm:my-20 my-12 sm:px-16 px-6 sm:py-12 py-8 sm:flex-row flex-col bg-white/3 border border-white/10 rounded-2xl backdrop-blur-sm`}
  >
    <div className="flex-1 flex flex-col">
      <h2 className="font-inter font-semibold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight w-full">Ready to get started?</h2>
      <p className={`font-inter font-normal text-white/60 text-base sm:text-lg leading-relaxed max-w-xl mt-4`}>
        Join investors who make smarter decisions with AI-powered analysis. Start analyzing stocks in seconds.
      </p>
    </div>
    <div className={`flex justify-center items-center sm:ml-10 ml-0 sm:mt-0 mt-8`}>
      <Button onClick={handleTryNow} className="bg-white text-black font-medium hover:bg-white/90" size={"lg"}>Try Now</Button>
    </div>
  </section>
};

export default CTA;
