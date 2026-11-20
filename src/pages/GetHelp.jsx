import Welcome from "../components/ui/Welcome";
import HelpCard from "../components/GetHelp/HeplCard";
import AccordionItem from "../components/GetHelp/AccordionItem";
import { Phone, MessageCircle, Mail } from "lucide-react";

function GetHelp() {
  return (
    <div className="p-6 font-serif md:flex-row gap-6">
      <div>
        <Welcome
          text="Get Help."
          child="Find answers or reach out to our team."
        />
      </div>
      <div className="flex flex-col lg:flex-row gap-5 mt-6">
        <HelpCard
          icon={<Phone />}
          className=" w-14 h-14 rounded-xl text-indigo-500 bg-indigo-100 "
          text="Call Us"
          text1="+355 676675430"
          text2="Mon-Fri, 9am-6pm"
        />
        <HelpCard
          icon={<MessageCircle />}
          className=" w-14 h-14 rounded-xl text-indigo-500 bg-indigo-100 "
          text="Live chat"
          text1="Online now"
          text2="Usually replies in minutes"
        />
        <HelpCard
          icon={<Mail />}
          className=" w-14 h-14 rounded-xl text-indigo-500 bg-indigo-100 "
          text="Email us"
          text1="one@example.com"
          text2="Reply within 24h"
        />
      </div>

      <div>
        <div className="flex items-center justify-center p-5 mt-5 font-bold text-lg bg-white rounded-2xl shadow-sm overflow-hidden">
          Frequently asked questions
        </div>
        <div className="mt-5">
          <AccordionItem
            question="How do I check my remaining data?"
            answer="Open the Overview page — your current data balance is shown on the Usage card, updated in real time as you use it."
          />
        </div>
        <div className="mt-5">
          <AccordionItem
            question="How do I activate a promo offer?"
            answer="On the Overview page, find the offer banner and tap 'Claim offer'. The extra data or benefit activates automatically, usually starting next month at no extra cost."
          />
        </div>
        <div className="mt-5">
          <AccordionItem
            question="What happens if I use all my data?"
            answer="Once your data runs out, your speed may be reduced or you can purchase a top-up bundle from the Overview page to keep browsing at full speed."
          />
        </div>
        <div className="mt-5">
          <AccordionItem
            question="Can I use my data abroad?"
            answer="Roaming availability depends on your plan. Check the Roaming section under Profile for countries included and any extra charges."
          />
        </div>
      </div>
    </div>
  );
}
export default GetHelp;
