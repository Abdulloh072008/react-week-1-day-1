import StatCard from "../../components/shared/Statcard"
import FeatureCard from "../../components/shared/FeatureCard"
import { FileText, Calendar, Users } from 'lucide-react';
import { Play } from 'lucide-react';
import heroBg from '../../assets/img/header-bg-1.png';
import love from "../../assets/img/lovely-teenage-girl-with-curly-hair-posing-yellow-tshirt-min 1.png"
import SectionHeader from "../../components/shared/SectionHeader";
import TotcCard from "../../components/shared/TotcCard";
import Features from "../../components/shared/Features";
import ExploreCourse from "../../components/shared/ExploreCourse";

const Home = () => {
  return (
    <>
      <main>
        <section className='mt-20' style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="flex items-center justify-between max-w-[1400px] mx-auto ">
            <div className="text-white max-w-2xl">
              <h1 className="text-5xl lg:text-[54px] font-bold leading-tight mb-6">
                <span className="text-[#F48C06]">Studying</span> Online is now much easier
              </h1>
              <p className="text-[24px] mb-10 opacity-90 w-[523px] leading-relaxed">
                TOTC is an interesting platform that will teach you in more an interactive way
              </p>
              <div className="flex flex-wrap items-center gap-8">
                <button className="bg-[#ffffff33] hover:bg-[#ffffff44] text-white px-8 py-4 rounded-full font-bold transition-all backdrop-blur-sm text-lg">
                  Join for free
                </button>
                <button className="flex items-center gap-4 group text-white">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-[#49BBBD] shadow-lg group-hover:scale-110 transition-transform">
                    <Play fill="currentColor" size={24} />
                  </div>
                  <span className="text-lg font-medium text-black">Watch how it works</span>
                </button>
              </div>
            </div>
            <div className="">
              <img src={love} alt="Student" className="w-[544px]" />
            </div>
          </div>
        </section>

        <section className="max-w-[1300px] m-auto py-15">
          <div className="flex flex-col items-center justify-center text-center mb-10">
            <h1 className="text-[48px] font-bold mb-6">Our Success</h1>
            <p className="w-[750px] text-[18px]">Ornare id fames interdum porttitor nulla turpis etiam. Diam vitae sollicitudin at nec nam et pharetra gravida. Adipiscing a quis ultrices eu ornare tristique vel nisl orci. </p>
          </div>
          <div className="flex justify-between mb-32">
            <StatCard value="15K+" label="Students" />
            <StatCard value="75%" label="Total success" />
            <StatCard value="30" label="Main questions" />
            <StatCard value="26" label="Chief experts" />
            <StatCard value="16 " label="Years of experience" />
          </div>
        </section>

        <section>
          <div className="px-6">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-16 lg:gap-24">
              <FeatureCard
                Icon={FileText}
                iconBg="bg-[#5B72EE]"
                title="Online Billing, Invoicing, & Contracts"
                description="Simple and secure control of your organization's financial and legal transactions. Send customized invoices and contracts"
              />
              <FeatureCard
                Icon={Calendar}
                iconBg="bg-[#29B9E7]"
                title="Easy Scheduling & Attendance Tracking"
                description="Schedule and reserve classrooms at one campus or multiple campuses. Keep detailed records of student attendance"
              />
              <FeatureCard
                Icon={Users}
                iconBg="bg-[#2563EB]"
                title="Customer Tracking"
                description="Automate and track emails to individuals or groups. Skilline’s built-in system helps organize your organization"
              />
            </div>
          </div>
        </section>

        <section className="max-w-[1300px] m-auto py-15 pt-30">
          <SectionHeader
            title="What is"
            highlight="TOTC?"
            description="TOTC is a platform that allows educators to create online classes whereby they can store the course materials online; manage assignments, quizzes and exams; monitor due dates; grade results and provide students with feedback all in oneplace."
          />

          <TotcCard/>
          
        </section>

        <section>
          <Features/>
        </section>
        
        <section>
          <ExploreCourse/>
        </section>
      </main>
    </>
  )
}

export default Home


