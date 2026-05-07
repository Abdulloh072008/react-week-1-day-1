import { Layout, Clock } from 'lucide-react';
import img from "../../assets/img/Rectangle 33.png"

const recommendedData = [
  {
    id: 1,
    title: "AWS Certified solutions Architect",
    category: "Design",
    duration: "3 Month",
    image: img,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor",
    author: {
      name: "Lina",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100"
    },
    price: "$80",
    oldPrice: "$100"
  },
  {
    id: 2,
    title: "AWS Certified solutions Architect",
    category: "Design",
    duration: "3 Month",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=400",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor",
    author: {
      name: "Lina",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100"
    },
    price: "$80",
    oldPrice: "$100"
  },
  {
    id: 3,
    title: "AWS Certified solutions Architect",
    category: "Design",
    duration: "3 Month",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor",
    author: {
      name: "Lina",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100"
    },
    price: "$80",
    oldPrice: "$100"
  },
  {
    id: 4,
    title: "AWS Certified solutions Architect",
    category: "Design",
    duration: "3 Month",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor",
    author: {
      name: "Lina",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100"
    },
    price: "$80",
    oldPrice: "$100"
  }
];

const RecommendedCourses = () => {
  return (
    <div className=" py-24 px-6">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-16">
          <h2 className="text-3xl font-bold text-black">Recommended for you</h2>
          <button className="text-[#49BBBD] font-bold text-sm hover:underline transition-all">See all</button>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {recommendedData.map((course) => (
            <div key={course.id} className="bg-white rounded-[40px] p-6 shadow-2xl flex flex-col hover:translate-y-[-10px] transition-all duration-300 group">
              
              {/* Image Container */}
              <div className="w-full h-48 rounded-[30px] overflow-hidden mb-6 shadow-inner">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
              </div>

              {/* Category & Duration */}
              <div className="flex items-center justify-between text-[#696984] mb-4 text-xs font-semibold px-2">
                <div className="flex items-center gap-2">
                  <Layout size={14} className="text-[#49BBBD]" />
                  <span>{course.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-[#49BBBD]" />
                  <span>{course.duration}</span>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-[#2F327D] mb-4 leading-snug px-2 line-clamp-2 min-h-[56px]">
                {course.title}
              </h3>

              {/* Description */}
              <p className="text-[#696984] text-sm leading-relaxed mb-8 px-2 line-clamp-3 grow">
                {course.description}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100 px-2 mt-auto">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden shadow-sm">
                    <img src={course.author.avatar} alt={course.author.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="font-bold text-sm text-[#2F327D]">{course.author.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#696984] text-xs line-through">{course.oldPrice}</span>
                  <span className="text-[#49BBBD] font-bold text-lg">{course.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default RecommendedCourses;
