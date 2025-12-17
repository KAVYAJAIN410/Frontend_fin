import { features } from "../app/constants";
import { Button } from "./ui/button";
import Image from "next/image";

const FeatureCard = ({ icon, title, content, index }: { icon: string; title: string; content: string; index: number }) => (
  <div
    className={`flex flex-row p-6 rounded-xl ${index !== features.length - 1 ? "mb-4" : "mb-0"
      } feature-card transition-all duration-200 ease-in-out cursor-pointer bg-white/2 border border-white/5 hover:border-white/10`}
  >
    <div
      className={`w-12 h-12 rounded-lg flex justify-center items-center bg-white/5 flex-shrink-0`}
    >
      <Image src={icon} alt="icon" className="w-6 h-6 object-contain opacity-80" />
    </div>
    <div className="flex-1 flex flex-col ml-4">
      <h4 className="font-inter font-semibold text-white text-base mb-1.5">
        {title}
      </h4>
      <p className="font-inter font-normal text-white/60 text-sm leading-relaxed">
        {content}
      </p>
    </div>
  </div>
);

const Business = () => {
  return (
    <section id="features" className="flex md:flex-row flex-col gap-12 mb-32">
      <div className="flex-1 flex justify-center md:items-start items-center flex-col text-center md:text-left">
        <h2 className="font-inter font-semibold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight tracking-tight w-full">
          Your trades,
          <br className="sm:block hidden" /> our intelligence
        </h2>
        <p className={`font-inter font-normal text-white/60 text-base sm:text-lg leading-relaxed max-w-[500px] mt-6`}>
          Deep financial analysis at your fingertips. Our AI processes earnings calls, financial ratios, and market data to deliver clear, actionable insights.
        </p>
        <Button className="mt-8 bg-white text-black font-medium hover:bg-white/90" size={"lg"} >Analyze Now</Button>
      </div>

      <div className="flex-1 flex md:ml-10 ml-0 md:mt-0 mt-10 relative flex-col items-start w-full">
        {features.map((feature, index) => (
          <FeatureCard key={feature.id} {...feature} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Business;
