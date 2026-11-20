import { CreditCard } from "lucide-react";

function PaymentsCard() {
  return (
    <div className="flex flex-col min-h-96 p-7 rounded-2xl bg-white shadow-sm w-2/5 gap-4">
      <div>
        <p className="text-amber-900">Payment methods</p>
      </div>
      <div className="mt-3">
        <div className="flex flex-row justify-between mb-6">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl text-yellow-900 bg-yellow-100">
            <CreditCard />
          </div>

          <p className="font-bold">Visa •••• 4242</p>
        </div>
        <div class="border-b border-gray-100 "></div>

        <div className="flex flex-row justify-between mb-6 mt-6">
          <p className="text-sm text-yellow-900">Expires</p>
          <p className="font-bold">08/28</p>
        </div>
        <div class="border-b border-gray-100"></div>

        <div className="flex flex-row justify-between mb-6 mt-6">
          <p className="text-sm text-yellow-900">PayPal</p>
          <p className="font-bold">name@example.com</p>
        </div>
        <div class="border-b border-gray-100"></div>

        <div className="flex flex-row justify-between mb-6 mt-6">
          <p className="text-sm text-yellow-900">Bank transfer</p>
          <p className="font-bold">IBAN •••• 7734</p>
        </div>
        <div class="border-b border-gray-100"></div>
      </div>
    </div>
  );
}
export default PaymentsCard;
