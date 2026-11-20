import { useOutletContext } from "react-router-dom";
import { Check } from "lucide-react";

import { useNavigate } from "react-router-dom";

function Modal({ isOpen, onClose, text, text1, text2, text3 }) {
  const currentCart = useOutletContext();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="flex flex-col justify-between p-6 rounded-2xl bg-white shadow-sm w-11/12 sm:w-1/3">
        <div className="flex justify-end">
          <button
            className="w-9 h-9 rounded-full font-medium text-sm bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
            onClick={onClose}>
            x
          </button>
        </div>
        <div className="flex justify-center">
          <div className="flex items-center justify-center w-14 h-14 rounded-full bg-green-200">
            <Check className="text-green-600" />
          </div>
        </div>
        <div className="flex flex-col items-center mt-2">
          <p className="text-lg font-bold"> {text3}</p>
          <p className="text-base text-gray-500">{text}</p>
        </div>
        <div className=" flex flex-row items-center justify-between mt-3">
          <div>
            <p className="text-xs text-gray-500">{text1}</p>
            <p className="text-xs">+355 {currentCart?.phoneNumber}</p>
          </div>
          <div>
            <p className="text-sm font-bold text-indigo-600">{text2}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Modal;
