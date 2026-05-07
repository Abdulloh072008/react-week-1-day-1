
const SectionHeader = ({ title, highlight, description }) => {
  return (
    <div className="text-center mb-16 max-w-4xl mx-auto px-4">
      <h2 className="text-4xl md:text-5xl font-bold text-[#2F327D] mb-8">
        {title} <span className="text-[#49BBBD]">{highlight}</span>
      </h2>
      <p className="text-[#696984] text-lg md:text-xl leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default SectionHeader;
