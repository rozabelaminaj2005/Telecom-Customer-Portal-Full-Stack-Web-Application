import Welcome from "../components/ui/Welcome";
import PayMethodCard from "../components/PayBill/PayMethodCard";
import OrderCard from "../components/PayBill/OrderCard";
import SecureCard from "../components/PayBill/SecureCard";
import Modal from "../components/ui/Modal";
import { useOutletContext } from "react-router-dom";
import { useState } from "react";

function PayBill() {
  const currentCart = useOutletContext();
  const [openModal, setOpenModal] = useState(false);
  const handleShowModal = () => setOpenModal(true);
  return (
    <div className="p-6 font-serif md:flex-row gap-6 w-full">
      <div>
        <Welcome
          text="Confirm your payment."
          child="Review the details below before paying."
        />
      </div>
      <div className="flex flex-row lg:flex-row gap-5 mt-6 items-center">
        <PayMethodCard onClaim={handleShowModal} />
        <div className="flex flex-col flex-1 min-w-0 gap-2">
          <OrderCard />
          <SecureCard />
        </div>
      </div>

      <Modal
        text="All your services stay active."
        text1="Phone number:"
        text2={`Due ${currentCart?.bill?.dueDate}`}
        text3="Payment successful"
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
    </div>
  );
}
export default PayBill;
