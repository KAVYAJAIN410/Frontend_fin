const Billing = () => {
  return (
    <>
      <div className="w-full flex flex-col md:flex-row relative justify-between my-32 items-stretch max-w-7xl gap-8">
        <section id="product" className="w-full md:w-1/2 flex">
          <div className={`border border-white/10 rounded-xl flex-col justify-between h-full bg-white/2 p-8 flex-1`}>
            <h2 className="font-inter font-semibold text-3xl sm:text-4xl text-white leading-tight w-full mb-4">
              Beyond the numbers
            </h2>
            <p className="font-inter font-normal text-white/60 text-base sm:text-lg leading-relaxed">
              We analyze financial ratios, earnings transcripts, and market sentiment to reveal what the numbers really mean. Get insights that matter, not just data.
            </p>
          </div>
        </section>
        <section id="features" className="w-full md:w-1/2 flex">
          <div className={`border border-white/10 rounded-xl bg-white/2 p-8 flex-1 flex justify-center items-start flex-col`}>
            <h2 className="font-inter font-semibold text-3xl sm:text-4xl text-white leading-tight w-full mb-4">
              Discover opportunities first
            </h2>
            <p className={`font-inter font-normal text-white/60 text-base sm:text-lg leading-relaxed`}>
              We analyze news and market sentiment to show you how events impact stocks. Find opportunities before they become trends, and make decisions with confidence.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default Billing;

