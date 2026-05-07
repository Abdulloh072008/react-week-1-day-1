
import bg from "../../assets/img/Rectangle 19-5.png"

const totcCardsData = [
  {
    id: 1,
    title: "For Instructors",
    buttonText: "Start a class today",
    bgImage: bg ,
    buttonStyle: "border-2 border-white text-white hover:bg-white/10"
  },
  {
    id: 2,
    title: "For Students",
    buttonText: "Enter access code",
    bgImage: bg, 
    buttonStyle: "bg-[#23BDEE] text-white hover:bg-[#1fa9d8]"
  }
];

const TotcCard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full">
      {totcCardsData.map((card) => (
        <div 
          key={card.id}
          className="relative h-[300px] md:h-[400px] w-[600px] rounded-[30px] overflow-hidden flex flex-col items-center justify-center text-center p-8 group transition-transform duration-300 hover:scale-[1.02] shadow-xl"
          style={{ backgroundImage: `url(${card.bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute  bg-black/40 group-hover:bg-black/50 transition-all"></div>
          <div className="relative z-10 flex flex-col items-center gap-8">
            <h3 className="text-white text-3xl font-bold tracking-wider uppercase drop-shadow-md">
              {card.title}
            </h3>
            <button className={`px-10 py-4 rounded-full text-lg font-medium transition-all shadow-lg active:scale-95 ${card.buttonStyle}`}>
              {card.buttonText}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TotcCard;
