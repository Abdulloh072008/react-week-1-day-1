import { memo } from 'react'
import { Avatar } from "@mui/material"
import course from "../../assets/img/{CA7ABDE8-2577-4DFF-B4B7-0734A66C4B88}.png"
import course37 from "../../assets/img/Group 237.png"
import group1 from "../../assets/img/Group 40-1.png"

const Cards = memo(() => {
    return (
        <div>
            <div className="max-w-[1400px] m-auto">
                <div className="flex items-center justify-between ">
                    <p className="text-[36px] font-bold">Welcome back, ready for your next lesson?</p>
                    <p className="text-[#49BBBD] text-[20px]">View hisotry</p>
                </div>
                <div className='flex items-center justify-between'>
                    <div className="bg-white w-115 p-3 rounded-3xl mt-5 ">
                        <img className="w-[487px]" src={group1} alt="" />
                        <div className="flex flex-col gap-3">
                            <p className="text-[24px]">AWS Certified Solutions Architect</p>
                            <div className="flex items-center gap-2">
                                <Avatar alt="Remy Sharp" src={course37} />
                                <p>Lina</p>
                            </div>
                            <img className="w-[483px]" src={course} alt="" />
                        </div>
                    </div>
                    <div className="bg-white w-115 p-3 rounded-3xl mt-5 ">
                        <img className="w-[487px]" src={group1} alt="" />
                        <div className="flex flex-col gap-3">
                            <p className="text-[24px]">AWS Certified Solutions Architect</p>
                            <div className="flex items-center gap-2">
                                <Avatar alt="Remy Sharp" src={course37} />
                                <p>Lina</p>
                            </div>
                            <img className="w-[483px]" src={course} alt="" />
                        </div>
                    </div>
                    <div className="bg-white w-115 p-3 rounded-3xl mt-5 ">
                        <img className="w-[487px]" src={group1} alt="" />
                        <div className="flex flex-col gap-3">
                            <p className="text-[24px]">AWS Certified Solutions Architect</p>
                            <div className="flex items-center gap-2">
                                <Avatar alt="Remy Sharp" src={course37} />
                                <p>Lina</p>
                            </div>
                            <img className="w-[483px]" src={course} alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
})

export default Cards