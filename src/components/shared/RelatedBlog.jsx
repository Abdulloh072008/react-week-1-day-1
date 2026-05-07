import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { Eye, ChevronLeft, ChevronRight } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const blogData = [
  {
    id: 1,
    title: "Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800",
    author: {
      name: "Lina",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100"
    },
    summary: "Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...",
    views: "251,232"
  },
  {
    id: 2,
    title: "Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
    author: {
      name: "Lina",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100"
    },
    summary: "Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...",
    views: "251,232"
  },
  {
    id: 3,
    title: "Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
    author: {
      name: "Lina",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100"
    },
    summary: "Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...",
    views: "251,232"
  },
  {
    id: 4,
    title: "Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800",
    author: {
      name: "Lina",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100"
    },
    summary: "Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...",
    views: "251,232"
  }
];

const RelatedBlog = () => {
  return (
    <div className="bg-[#EBF5FF] py-24 px-6 ">
      <div className="max-w-[1400px] mx-auto relative">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-bold text-black tracking-tight">Related Blog</h2>
          <button className="text-[#49BBBD] font-bold text-sm hover:underline">See all</button>
        </div>

        {/* Swiper Container */}
        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          navigation={{
            prevEl: '.swiper-button-prev-custom',
            nextEl: '.swiper-button-next-custom',
          }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2 }
          }}
          className="pb-20"
        >
          {blogData.map((blog) => (
            <SwiperSlide key={blog.id}>
              <div className="bg-white rounded-[40px] p-8 h-150  flex flex-col hover:translate-y-[-8px] transition-all duration-300">
                <div className="w-full h-80 rounded-[30px] overflow-hidden mb-3 shadow-inner">
                  <img src={blog.image} alt={blog.title} className="w-[764px] h-[420px] object-cover" />
                </div>

                <h3 className="text-[26px] font-bold text-[#2F327D] leading-tight mb-5">
                  {blog.title}
                </h3>

                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-full overflow-hidden shadow-md">
                    <img src={blog.author.avatar} alt={blog.author.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="font-bold text-lg text-[#2F327D]">{blog.author.name}</span>
                </div>

                <p className="text-[#696984] text-lg leading-relaxed mb-5 grow">
                  {blog.summary}
                </p>

                <div className="flex items-center justify-between mt-auto pt-0 border-t border-gray-100">
                  <button className="text-[#696984] text-lg font-medium hover:text-[#49BBBD] underline underline-offset-4 decoration-gray-300">
                    Read more
                  </button>
                  <div className="flex items-center gap-3 text-[#696984]">
                    <Eye size={20} className="text-[#49BBBD]" />
                    <span className="text-sm font-medium">{blog.views}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="absolute bottom-0 right-0 flex gap-4 z-20">
          <button className="swiper-button-prev-custom w-12 h-12 bg-white/10 hover:bg-[#49BBBD] text-white flex items-center justify-center rounded-xl transition-all shadow-lg backdrop-blur-md">
            <ChevronLeft size={24} />
          </button>
          <button className="swiper-button-next-custom w-12 h-12 bg-[#49BBBD] hover:bg-[#3da9ab] text-white flex items-center justify-center rounded-xl transition-all shadow-lg">
            <ChevronRight size={24} />
          </button>
        </div>

      </div>
    </div>
  );
};

export default RelatedBlog;
