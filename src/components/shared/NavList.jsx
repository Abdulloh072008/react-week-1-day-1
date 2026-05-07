import { memo } from 'react'
import { NavLink } from "react-router";


const navLists = [
    {
        path: "/coures",
        title: "Courses",
    },
    {
        path: "/blog",
        title: "Blog",
    },
    {
        path: "/checkout",
        title: "Checkout",
    },
    {
        path: "/couresditail",
        title: "Coures ditails",
    }
];

const NavList = memo(() => {
    return (
        <>
            <div>
                {navLists.map((navList) => (
                    <NavLink
                        style={({ isActive }) => ({
                            fontWeight: isActive ? "bold" : "normal",
                            color: isActive ? "#2563eb" : "white",

                        })}
                        className=" rounded-[50px] py-2 px-5 w-full text-center"
                        key={(navList.title)}
                        to={navList.path}
                    >
                        {(navList.title)}
                    </NavLink>
                ))}
            </div>
        </>
    )
})

export default NavList