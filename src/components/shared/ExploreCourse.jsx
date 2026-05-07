import { ArrowRight, Star } from 'lucide-react';

const courseData = [
  {
    category: "Lorem Ipsum",
    featuredPosition: 'right',
    tags: [
      { name: "Ut Sed Eros", color: "bg-[#FF782D]" },
      { name: "Curabitur Egestas", color: "bg-[#FF5A5A]" },
      { name: "Quisque Conseq...", color: "bg-[#A16207]" },
      { name: "Cras Convallis", color: "bg-[#F59E0B]" },
      { name: "Vestibulum fauci...", color: "bg-[#C084FC]" },
      { name: "Ut Sed Eros", color: "bg-[#0EA5E9]" },
      { name: "Vestibulum fauci", color: "bg-[#86B9B0]" }
    ],
    featured: {
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400",
      title: "Integer id Orc Sed Ante Tincidunt",
      description: "Cras convallis lacus orci, tristique tincidunt magna fringilla at faucibus vel.",
      price: "$ 450",
      rating: 5
    }
  },
  {
    category: "Quisque a Consequat",
    featuredPosition: 'center',
    tags: [
      { name: "Ut Sed Eros", color: "bg-[#FF782D]" },
      { name: "Curabitur Egestas", color: "bg-[#FF5A5A]" },
      { name: "Quisque Consequat", color: "bg-[#A16207]" },
      { name: "Cras Convallis", color: "bg-[#F59E0B]" },
      { name: "Vestibulum faucibu", color: "bg-[#86B9B0]" },
      { name: "Ut Sed Eros", color: "bg-[#0EA5E9]" },
      { name: "Vestibulum faucibu", color: "bg-[#86B9B0]" }
    ],
    featured: {
      image: "https://images.unsplash.com/photo-1444464666168-49d633b867ad?auto=format&fit=crop&q=80&w=400",
      title: "Integer id Orc Sed Ante Tincidunt",
      description: "Cras convallis lacus orci, tristique tincidunt magna fringilla at faucibus vel.",
      price: "$ 450",
      rating: 5
    }
  },
  {
    category: "Aenean Facilisis",
    featuredPosition: 'left',
    tags: [
      { name: "Ut Sed Eros", color: "bg-[#FF782D]" },
      { name: "Curabitur Egestas", color: "bg-[#FF5A5A]" },
      { name: "Quisque Consequat", color: "bg-[#A16207]" },
      { name: "Cras Convallis", color: "bg-[#F59E0B]" },
      { name: "Vestibulum faucibu", color: "bg-[#86B9B0]" },
      { name: "Ut Sed Eros", color: "bg-[#0EA5E9]" },
      { name: "Vestibulum faucibu", color: "bg-[#86B9B0]" }
    ],
    featured: {
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=400",
      title: "Integer id Orc Sed Ante Tincidunt",
      description: "Cras convallis lacus orci, tristique tincidunt magna fringilla at faucibus vel.",
      price: "$ 450",
      rating: 5
    }
  }
];

const ExploreCourse = () => {
  return (
    <div className="bg-[#EBF5FF] py-24 px-6 overflow-hidden ">
        <div className="max-w-[1400px] mx-auto text-black">
        
        <div className="mb-16">
          <h2 className="text-4xl font-bold  mb-4">Explore Course</h2>
          <p className="text-[#696984] text-lg">Ut sed eros finibus, placerat orci id, dapibus.</p>
        </div>

        <div className="space-y-40">
          {courseData.map((section) => (
            <div key={section.id} className="relative">
              <div className="flex items-center justify-between mb-12">
                <h3 className="text-2xl font-semibold text-black flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-sm">🌍</span>
                  {section.category}
                </h3>
                <button className="flex items-center gap-2 text-[#49BBBD] font-bold tracking-widest text-sm hover:translate-x-1 transition-transform">
                  SEE ALL <ArrowRight size={18} />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 lg:gap-6 min-h-[400px]">
                
                {section.featuredPosition !== 'left' && section.tags.slice(0, section.featuredPosition === 'right' ? 7 : 4).map((tag, idx) => (
                  <div 
                    key={idx}
                    className={`w-14 h-64 rounded-4xl ${tag.color} flex items-center justify-center -rotate-12 transform hover:rotate-0 transition-all duration-300 shadow-2xl border-4 border-white/5`}
                  >
                    <span className="text-white font-bold whitespace-nowrap -rotate-90 origin-center text-xs tracking-widest uppercase">
                      {tag.name}
                    </span>
                  </div>
                ))}

                <div className={`grow max-w-180 bg-white rounded-[3rem] p-8 flex flex-col md:flex-row gap-8 shadow-2xl relative z-10 transition-all duration-500 hover:shadow-[#49BBBD]/10 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]`}>
                  <div className="w-full md:w-5/12 rounded-4xl overflow-hidden h-64 relative shrink-0">
                     <img src={section.featured.image} alt="Course" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <h4 className="text-2xl font-bold text-[#2F327D] mb-4 leading-tight">
                        {section.featured.title}
                      </h4>
                      <p className="text-[#696984] text-sm leading-relaxed mb-6">
                        {section.featured.description}
                      </p>
                    </div>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <div className="flex gap-1 text-[#F48C06]">
                          {[...Array(section.featured.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                        </div>
                        <span className="font-bold text-[#2F327D] text-xl">{section.featured.price}</span>
                      </div>
                      <button className="w-full py-3.5 rounded-full border-2 border-[#49BBBD] text-[#49BBBD] font-bold hover:bg-[#49BBBD] hover:text-white transition-all text-xs uppercase tracking-widest active:scale-95">
                        Explore
                      </button>
                    </div>
                  </div>
                </div>

                {section.featuredPosition !== 'right' && section.tags.slice(section.featuredPosition === 'left' ? 1 : 4).map((tag, idx) => (
                  <div 
                    key={idx}
                    className={`w-14 h-64 rounded-4xl ${tag.color} flex items-center justify-center -rotate-12 transform hover:rotate-0 transition-all duration-300 shadow-2xl border-4 border-white/5`}
                  >
                    <span className="text-white font-bold whitespace-nowrap -rotate-90 origin-center text-xs tracking-widest uppercase">
                      {tag.name}
                    </span>
                  </div>
                ))}

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ExploreCourse;
