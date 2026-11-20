import Badge from "../ui/Badge";
import { useNavigate, useOutletContext } from "react-router-dom";
import button from "../ui/button";

function BalanceCard() {
  const currentCart = useOutletContext();
  const navigate = useNavigate();
  return (
    <div className="flex flex-col min-h-96 p-7  rounded-2xl bg-white shadow-sm w-3/5 gap-4">
      <div>
        <div>
          <Badge
            text={currentCart?.bill?.dueDate}
            className="bg-blue-200 text-blue-700 px-8"
          />
          <p className="text-gray-500">Current balance</p>
        </div>
        <div className="flex flex-col gap-7">
          <div>
            <p className="text-3xl font-bold mt-6">
              {currentCart?.bill?.amount} ALL
            </p>
          </div>
          <div>
            <button
              onClick={() => navigate("/payments")}
              className="w-xs py-3 rounded-lg font-medium text-lg bg-indigo-100 text-indigo-600 border border-indigo-200 hover:bg-indigo-50 cursor-pointer">
              Pay bill securely →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default BalanceCard;
