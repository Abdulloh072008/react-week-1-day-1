import { Link } from 'react-router-dom';
import FeatureItem from './FeatureItem';
import logo from "../../assets/img/{F56D7E6B-EBF5-4BC2-B893-D16D4FD5382A}.png";
import group from "../../assets/img/Group 122.png"
import group3 from "../../assets/img/Group 124.png"
import group2 from "../../assets/img/Group 92.png"
import group4 from "../../assets/img/Group 106.png"


const featuresData = [
  {
    id: 1,
    highlight: "Tools",
    title: "For Teachers And Learners",
    description: "TOTC has a dynamic set of teaching tools built to be deployed and used during class. Teachers can produce assignments, and share for students to complete and submit.",
    image: group,
    isReversed: true
  },
  {
    id: 2,
    highlight: "Assessments,",
    title: "Quizzes, Tests",
    description: "Easily launch live assignments, quizzes, and tests. Student results are automatically entered in the online gradebook.",
    image: group2,
    isReversed: false
  },
  {
    id: 3,
    highlight: "Class Management",
    title: "Tools for Educators",
    description: "Class provides tools to help run and manage the class such as: Rosters, Attendance, and more. With the Gradebook, teachers can review and grade tests and exams manually.",
    image: group3,
    isReversed: true
  },
  {
    id: 4,
    highlight: "One-on-One",
    title: "Discussions",
    description: "Teachers and learner students can celebrate students privately without leaving the main room environment.",
    image: group4,
    isReversed: false
  }
];

const Features = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-5xl font-bold text-[#2F327D] mb-6">
          Our <span className="text-[#49BBBD]">Features</span>
        </h2>
        <p className="text-[#696984] text-lg max-w-2xl mx-auto">
          This very extraordinary feature, can make learning activities more efficient
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-16 md:gap-32 py-20">
        <div className="w-full md:w-1/2">
           <img src={logo} alt="" />
        </div>
        <div className="w-full md:w-1/2 space-y-8">
          <h3 className="text-3xl md:text-4xl font-bold text-[#2F327D]">
            A <span className="text-[#49BBBD]">user interface</span> designed for the classroom
          </h3>
          <ul className="space-y-6">
             <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center shrink-0">
                   <div className="w-6 h-6 bg-[#49BBBD]/20 rounded-md"></div>
                </div>
                <p className="text-[#696984] text-lg">Teachers don't get lost in the grid view and have a dedicated Podium space.</p>
             </li>
             <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center shrink-0">
                   <div className="w-6 h-6 bg-[#F48C06]/20 rounded-md"></div>
                </div>
                <p className="text-[#696984] text-lg">TA's and presenters can be moved to the front of the class.</p>
             </li>
             <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center shrink-0">
                   <div className="w-6 h-6 bg-[#2563EB]/20 rounded-md"></div>
                </div>
                <p className="text-[#696984] text-lg">Teachers can easily see all students and class data at once.</p>
             </li>
          </ul>
        </div>
      </div>

      <div className="mt-20">
        {featuresData.map((feature) => (
          <FeatureItem 
            key={feature.id}
            highlight={feature.highlight}
            title={feature.title}
            description={feature.description}
            image={feature.image}
            isReversed={feature.isReversed}
          />
        ))}
      </div>

      <div className="mt-20 text-center">
        <Link to={"/membership"} className="px-10 py-4 rounded-full border border-[#49BBBD] text-[#49BBBD] font-bold hover:bg-[#49BBBD] hover:text-white transition-all duration-300 shadow-lg active:scale-95">
           See more features
        </Link>
      </div>
    </section>
  );
};

export default Features;
