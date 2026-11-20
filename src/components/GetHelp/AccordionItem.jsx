import { useState } from "react";
import { ChevronDown } from "lucide-react";

function AccordionItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          className="w-full flex justify-between items-center p-5 text-left text-lg hover:bg-indigo-50 transition-colors">
          {question}
          <ChevronDown
            className={`text-indigo-500 transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && <div className="px-5 pb-5 text-gray-600">{answer}</div>}
      </div>
    </div>
  );
}
export default AccordionItem;
