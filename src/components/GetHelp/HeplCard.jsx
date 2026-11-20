function HelpCard({ icon, text, text1, text2, className }) {
  return (
    <div className="flex flex-col min-h-80 p-7 rounded-2xl bg-white shadow-sm w-2/6 gap-4 hover:bg-indigo-100 hover:-translate-y-6 transition-transform duration-3 ">
      <div>
        <div className={`flex justify-center items-center  ${className}`}>
          {icon}
        </div>
      </div>
      <div className="font-bold text-2xl flex justify-center">{text}</div>
      <div className="text-indigo-500 text-lg flex justify-center">{text1}</div>
      <div className="text-red-500 text-lg flex justify-center">{text2}</div>
    </div>
  );
}
export default HelpCard;
