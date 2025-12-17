import { Dispatch, SetStateAction } from "react";

interface SuggestionCardProps {
  text: string;
  onClick?: () => void;
}

interface PromptSuggestion {
  setPrompt : Dispatch<SetStateAction<string>>
}

const SuggestionCard = ({ text, onClick }: SuggestionCardProps) => {
  return (
    <div 
      className="p-5 w-full border border-white/10 bg-white/2 hover:bg-white/5 hover:border-white/20 transition-all duration-200 cursor-pointer rounded-xl flex justify-center items-center"
      onClick={onClick}
    >
      <h1 className="text-sm font-inter font-normal text-white/80 text-center">{text}</h1>
    </div>
  );
};

const PromptSuggestion = ({setPrompt} : PromptSuggestion ) => {
  const suggestions = [
    "Analyze Reliance Industries financial performance",
    "Latest news and earnings call insights for Adani Green",
    "Transcript analysis for Power Finance Corporation",
    "Complete analysis of HDFC Bank stock"
  ];

  const handleSuggestionClick = (suggestion: string) => {
    setPrompt(suggestion)
  };

  return (
    <div className="w-full flex flex-col justify-center items-center">
      <h1 className="text-2xl sm:text-3xl font-inter font-semibold text-white my-8">What would you like to analyze?</h1>
      <div className="flex flex-col justify-center items-center gap-3 w-full mb-8">
        <div className="flex flex-row gap-3 w-full max-w-2xl">
          <SuggestionCard 
            text={suggestions[0]} 
            onClick={() => handleSuggestionClick(suggestions[0])} 
          />
          <SuggestionCard 
            text={suggestions[1]} 
            onClick={() => handleSuggestionClick(suggestions[1])} 
          />
        </div>
        <div className="flex flex-row gap-3 w-full max-w-2xl">
          <SuggestionCard 
            text={suggestions[2]} 
            onClick={() => handleSuggestionClick(suggestions[2])} 
          />
          <SuggestionCard 
            text={suggestions[3]} 
            onClick={() => handleSuggestionClick(suggestions[3])} 
          />
        </div>
      </div>
    </div>
  );
};

export default PromptSuggestion;