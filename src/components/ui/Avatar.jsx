function Avatar({ person }) {
  return (
    <div className="w-10 h-10 shrink-0 rounded-xl bg-indigo-500 text-white font-bold flex items-center justify-center font-serif">
      {person?.name?.[0]}
      {person?.lastName?.[0]}
    </div>
  );
}
export default Avatar;
