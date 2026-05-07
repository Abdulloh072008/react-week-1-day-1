import NavList from "../shared/NavList"
import logo from "../../assets/img/Group 112.png"
import { Link } from "react-router-dom"

const Header = () => {
    return (
        <>
            <header className="bg-[#49BBBD] text-white fixed top-0 left-0 right-0 z-50">
                <div className="flex items-center justify-between max-w-[1400px] mx-auto py-2">
                    <div>
                        <Link to={"/"}>
                            <img src={logo} alt="" />
                        </Link>
                    </div>
                    <div >
                        <NavList />
                    </div>
                    <div className="flex items-center gap-2">
                        <Link to={"/login"} className="rounded-[50px] py-2 px-7 border text-black border-[#7ECCCD] bg-[#FFFFFF]" >Log in</Link>
                        <Link to={"/signup"} className="rounded-[50px] py-2 px-7 border border-[#7ECCCD] bg-[#7ECDCE]" >Sign up</Link>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header