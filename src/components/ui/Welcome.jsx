import Badge from "./Badge";
import { Circle } from "lucide-react";

function Welcome({ text, child }) {
  return (
    <div className="flex flex-col">
      <Badge text="MY ONE DASHBOARD" className="text-blue-900 font-bold" />
      <div className="flex flex-col">
        <span className="text-3xl">{text}</span>
        <p className="text-lg text-gray-500">{child} </p>
        <div className="flex flex-row-reverse">
          <Badge
            text=" All services active"
            className="bg-gray-200 px-8"
            icon={<Circle size={8} fill="green" className="text-green-900" />}
          />
        </div>
      </div>
    </div>
  );
}
export default Welcome;
