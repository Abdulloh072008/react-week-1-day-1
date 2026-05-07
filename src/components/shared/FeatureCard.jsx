
const FeatureCard = ({ Icon, iconBg, title, description }) => {
  return (
    <div className="relative bg-white p-8 rounded-3xl shadow-[0_10px_60px_-15px_rgba(0,0,0,0.1)] flex flex-col items-center text-center mt-12 transition-transform hover:scale-105 duration-300">
      <div className={`absolute -top-12 w-24 h-24 rounded-full ${iconBg} flex items-center justify-center text-white shadow-xl`}>
        <Icon size={44} strokeWidth={1.5} />
      </div>
      <h3 className="text-2xl font-bold text-[#2F327D] mt-10 mb-5 leading-tight px-4">
        {title}
      </h3>
      <p className="text-[#696984] leading-relaxed text-lg">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;
