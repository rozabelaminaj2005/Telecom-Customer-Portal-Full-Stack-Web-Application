import Welcome from "../../components/ui/Welcome";
import PlanCard from "../../components/Overview/PlanCard";
import UsageCard from "../../components/Overview/UsageCard";
import BillCard from "../../components/Overview/BillCrad";
import PromoCard from "../../components/Overview/PromoCard";
import InfoCrad from "../../components/Overview/InfoCrad";
import Modal from "../../components/ui/Modal";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";

function Overview() {
  const currentCart = useOutletContext();
  const [openModal, setOpenModal] = useState(false);
  const handleShowModal = () => setOpenModal(true);
  return (
    <div className="p-6 font-serif md:flex-row gap-6">
      <div>
        <Welcome
          text={`Welcome, ${currentCart?.name}`}
          child="Your One account."
        />
      </div>
      <div className="flex flex-col lg:flex-row gap-5 mt-6">
        <PlanCard />
        <UsageCard />
      </div>
      <div className="flex flex-col lg:flex-row gap-5 mt-6">
        <BillCard />
        <PromoCard onClaim={handleShowModal} />
      </div>
      <div className="mt-6">
        <InfoCrad />
      </div>
      <Modal
        text=" You will get 80 GB for the same price."
        text1="Next month"
        text2="80 GB"
        text3="Your offer is activated!"
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
    </div>
  );
}
export default Overview;
