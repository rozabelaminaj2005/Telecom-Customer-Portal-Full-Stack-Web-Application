import { Gift, ChevronRight } from "lucide-react";

function PromoCard({ onClaim }) {
  return (
    <div className="flex items-center justify-center min-h-50 p-7 sm:p-8 rounded-2xl bg-indigo-50 shadow-sm w-2/5">
      <div className="flex flex-row gap-2">
        <div className="flex flex-row items-center gap-2">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-pink-100 text-pink-400">
            <Gift />
          </div>
          <div className="flex flex-col">
            <p className="text-xs text-pink-400">JUST FOR YOU</p>
            <p className="text-base text-pink-400">Double your data</p>
            <p className="text-red-900">
              Get 80 GB next month for the same price.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClaim}
          aria-label="View offer"
          className="bg-gray-200 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer">
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
export default PromoCard;
