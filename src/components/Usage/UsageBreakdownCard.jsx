import { useOutletContext } from "react-router-dom";

function UsageBreakdownCard() {
  const currentCart = useOutletContext();
  return (
    <div className="flex flex-col min-h-96 p-7 rounded-2xl bg-white shadow-sm w-2/5 gap-3">
      <div>
        <p>Usage breakdown</p>
      </div>
      <div className="mt-3">
        <div className="flex flex-row justify-between mb-6">
          <p className="text-sm text-gray-500">Social</p>
          <p className="font-bold">
            {currentCart?.usage?.breakdown?.social} GB
          </p>
        </div>
        <div class="border-b border-gray-100 "></div>

        <div className="flex flex-row justify-between mb-6 mt-6">
          <p className="text-sm text-gray-500">Video</p>
          <p className="font-bold">{currentCart?.usage?.breakdown?.video} GB</p>
        </div>
        <div class="border-b border-gray-100"></div>

        <div className="flex flex-row justify-between mb-6 mt-6">
          <p className="text-sm text-gray-500">Browsing</p>
          <p className="font-bold">
            {currentCart?.usage?.breakdown?.browsing} GB
          </p>
        </div>
        <div class="border-b border-gray-100"></div>

        <div className="flex flex-row justify-between mb-6 mt-6">
          <p className="text-sm text-gray-500">Other</p>
          <p className="font-bold">{currentCart?.usage?.breakdown?.other} GB</p>
        </div>
        <div class="border-b border-gray-100"></div>
      </div>
    </div>
  );
}
export default UsageBreakdownCard;
