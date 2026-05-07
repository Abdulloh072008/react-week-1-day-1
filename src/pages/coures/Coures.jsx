import Cards from "../../components/shared/Cards"
import Button from '@mui/material/Button';
import RecommendedCourses from "../../components/shared/RecommendedCourses";



const Coures = () => {
  return (
    <>
      <main className="bg-[#EBF5FF]">
        <section className="bg-[#EBF5FF] mt-25 py-5">
          <Cards />
        </section>

        <section>
          <RecommendedCourses />
        </section>

        <section className="bg-[white]">
          <RecommendedCourses />
        </section>

        <section className="bg-white py-15">
          <div className="bg-[#252641] text-white flex flex-col items-center gap-8 py-10 max-w-[1400px] m-auto rounded-4xl ">
            <p className='text-[36px] text-center font-bold'>Online coaching lessons for remote learning.</p>
            <p className="text-[24px] w-[1200px] text-center">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempos Lorem ipsum dolor sitamet, consectetur adipiscing elit, sed do eiusmod tempor</p>
            <Button sx={{ bgcolor: "#49BBBD", color: "white", px: 5, py: 2, display: "block", m: "auto" }}>Start learning now</Button>
          </div>
        </section>

        <section className="bg-[white]">
          <RecommendedCourses />
        </section>

        <section className="">
          <RecommendedCourses />
        </section>
      </main>
    </>
  )
}

export default Coures