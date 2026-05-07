
const StatCard = ({ value, label }) => {
  return (
    <div className="flex flex-col items-center text-center p-4">
      <h2 className="text-[96px] bg-linear-to-r from-[#2178B8] to-[#27B5BB] bg-clip-text text-transparent">
        {value}
      </h2>
      <p className="text-[32px] text-[#2D2D2D] leading-0.5">
        {label}
      </p>
    </div>
  );
};

export default StatCard;
