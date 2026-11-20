import { useOutletContext } from "react-router-dom";
import { useState } from "react";

function PayMethodCard({ onClaim }) {
  const currentCart = useOutletContext();
  const [active, setActive] = useState("");
  const handleSelect = (card) => {
    setActive(active === card ? null : card);
  };

  return (
    <div className="flex flex-col min-h-80 p-8 rounded-2xl bg-white shadow-sm w-1/2 shrink-0 gap-4">
      <div>
        <div className="flex flex-row justify-between">
          <p className="text-lg text-gray-500 ">Amount due</p>
          <p className="text-3xl font-bold">{currentCart?.plan?.price} ALL</p>
        </div>
        <div className="mt-3">
          <p className="text-lg flex items-center justify-center font-bold text-indigo-500">
            Choose a payment method
          </p>
        </div>
        <div>
          <button
            type="button"
            onClick={() => handleSelect("visa")}
            className={`w-full flex items-center justify-between px-4 py-4 mt-3 rounded-lg border font-medium text-left transition cursor-pointer
            ${
              active === "visa"
                ? "bg-indigo-50 border-indigo-400 text-indigo-700"
                : "bg-white border-gray-200 hover:bg-gray-50"
            }`}>
            <span className="flex items-center gap-3">Visa •••• 4242</span>
          </button>
          <button
            type="button"
            onClick={() => handleSelect("paypal")}
            className={`w-full flex items-center justify-between px-4 py-4 mt-3 rounded-lg border font-medium text-left transition cursor-pointer
            ${
              active === "paypal"
                ? "bg-indigo-50 border-indigo-400 text-indigo-700  "
                : "bg-white border-gray-200 hover:bg-gray-50"
            }`}>
            <span className="flex items-center gap-3">
              PayPal — {currentCart?.email}
            </span>
          </button>
          <button
            type="button"
            onClick={() => handleSelect("iban")}
            className={`w-full flex items-center justify-between px-4 py-4 mt-3 rounded-lg border font-medium text-left transition cursor-pointer
            ${
              active === "iban"
                ? "bg-indigo-50 border-indigo-400 text-indigo-700"
                : "bg-white border-gray-200 hover:bg-gray-50"
            }`}>
            <span className="flex items-center gap-3">
              Bank transfer — IBAN •••• 7734
            </span>
          </button>
          <div>
            <button
              onClick={onClaim}
              className="w-full p-4 mt-3 text-lg rounded-lg font-bold bg-white  border border-indigo-200 hover:bg-indigo-50 cursor-pointer">
              Pay {currentCart?.plan?.price} ALL now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default PayMethodCard;
