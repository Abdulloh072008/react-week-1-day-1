import Button from '@mui/material/Button';
import laptop from "../../assets/img/Group 40.png"
import group from "../../assets/img/Group 249.png"
import group1 from "../../assets/img/Group 250.png"
import RelatedBlog from '../../components/shared/RelatedBlog';
import RecommendedCourses from '../../components/shared/RecommendedCourses';

const Blog = () => {
  return (
    <>
      <main>
        <section className='mt-25 bg-[#EBF5FF]'>
          <div className='max-w-[1400px] m-auto py-10 flex items-center justify-between'>
            <div className='w-[670px] flex flex-col gap-5 items-start'>
              <p className='text-[24px]'>By Themadbrains in <span className="text-[#49BBBD] ">inspiration</span> </p>
              <h1 className='text-[44px] font-bold' >Why Swift UI Should Be on the Radar of Every Mobile Developer</h1>
              <p className='text-[24px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempos Lorem ipsum dolor sitamet, consectetur adipiscing elit, sed do eiusmod tempor</p>
              <Button sx={{ bgcolor: "#49BBBD", px: 5, py: 2 }} variant="contained">Start learning now</Button>
            </div>
            <div>
              <img className='w-[600px]' src={laptop} alt="" />
            </div>
          </div>
        </section>

        <section className='max-w-[1400px] m-auto py-15'>
          <p className='text-[30px] font-bold'>Reading blog list</p>
          <div className='flex items-center justify-between mt-5'>
            <img className='w-[330px]' src={group} alt="" />
            <img className='w-[330px]' src={group1} alt="" />
            <img className='w-[330px]' src={group} alt="" />
            <img className='w-[330px]' src={group} alt="" />
          </div>
        </section>

        <section>
          <RelatedBlog />
        </section>

        <section>
          <RecommendedCourses/>
        </section>
      </main>
    </>
  )
}

export default Blog