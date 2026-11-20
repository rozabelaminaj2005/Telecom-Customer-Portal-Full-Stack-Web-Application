import { ShieldCheck, Lock } from "lucide-react";

function SecureCard() {
  return (
    <div className="min-h-50 p-7 rounded-2xl bg-white shadow-sm ">
      <div className="flex items-center justify-center">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-50">
          <ShieldCheck className="text-green-500" />
        </div>
      </div>
      <div className="text-center text-green-700 font-bold">
        <p>Secure payment</p>
      </div>
      <div className="text-center text-gray-700">
        <p>
          Your payment is encrypted end-to-end. All your services stay active
        </p>
        <p > immediately after payment.</p>
      </div>
      <div className="border-b border-gray-200 mt-1"></div>

      <div className="flex flex-row items-center gap-1 mt-1 text-gray-700">
        <Lock size={12} />
        <p className="text-sm">256-bit SSL encryption</p>
      </div>
    </div>
  );
}
export default SecureCard;
