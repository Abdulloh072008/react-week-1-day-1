const FeatureItem = ({ title, highlight, description, image, isReversed }) => {
  return (
    <div className={`flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16 md:gap-32 py-20`}>
      <div className="w-full md:w-1/2 flex justify-center">
           <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>

      <div className="w-full md:w-1/2 text-left space-y-6">
        <h3 className="text-3xl md:text-4xl font-bold text-[#2F327D] leading-tight">
          <span className="text-[#49BBBD]">{highlight}</span> {title}
        </h3>
        <p className="text-[#696984] text-lg leading-relaxed max-w-xl">
          {description}
        </p>
      </div>
    </div>
  );
};

export default FeatureItem;
