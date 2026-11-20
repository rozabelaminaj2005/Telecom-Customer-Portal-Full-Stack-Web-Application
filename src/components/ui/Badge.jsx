function Badge({ text, className, icon }) {
  return (
    <span
      className={`inline-flex items-center gap-2 py-1 rounded-full text-sm font-medium ${className}`}>
      {icon}
      {text}
    </span>
  );
}
export default Badge;
