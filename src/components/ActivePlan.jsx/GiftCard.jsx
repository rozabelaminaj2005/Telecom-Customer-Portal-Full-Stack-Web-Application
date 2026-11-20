import { useState } from "react";
import { Gift, Check } from "lucide-react";

function GiftCard() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="flex flex-col w-2/5 p-7 rounded-xl bg-white shadow-sm gap-3 min-h-120 items-center justify-center text-center">
      {!opened ? (
        <button
          onClick={() => setOpened(true)}
          className="flex flex-col items-center gap-4 cursor-pointer">
          <div className="w-32 h-32 rounded-2xl bg-red-100 flex items-center justify-center animate-bounce hover:bg-red-200 transition-colors">
            <Gift size={70} className="text-red-700" />
          </div>
          <p className="text-2xl font-black text-red-700">You've got a gift!</p>
          <p className="text-base text-red-300">Tap the box to open it</p>
        </button>
      ) : (
        <div className="w-full">
          <div className="flex items-center justify-center w-14 h-14 rounded-full bg-red-100 text-red-700 mx-auto">
            <Gift />
          </div>
          <p className="text-sm text-red-700 uppercase tracking-wide mt-4">
            Welcome gift
          </p>
          <p className="text-5xl  font-black mt-2">+5 GB</p>
          <p className="text-lg text-red-700 mt-1">
            Bonus data for your new plan
          </p>

          <div className="flex flex-col items-start gap-3 mt-6 ml-2">
            <div className="flex flex-row gap-2 items-center">
              <div className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center">
                <Check className="w-3.5 h-3.5 text-red-600" />
              </div>
              <p className="text-sm text-gray-600">Valid for 30 days</p>
            </div>
            <div className="flex flex-row gap-2 items-center">
              <div className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center">
                <Check className="w-3.5 h-3.5 text-red-600" />
              </div>
              <p className="text-sm text-gray-600">Added automatically</p>
            </div>
            <div className="flex flex-row gap-2 items-center">
              <div className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center">
                <Check className="w-3.5 h-3.5 text-red-600" />
              </div>
              <p className="text-sm text-gray-600">No extra cost</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default GiftCard;
