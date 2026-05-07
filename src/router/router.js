import { lazy } from "react";

export let Home = lazy(()=>import("../pages/home/Home"))
export let Blog = lazy(()=>import("../pages/blog/Blog"))
export let Coures = lazy(()=>import("../pages/coures/Coures"))
export let Couresditail = lazy(()=>import("../pages/couresdetails/Couresditail"))
export let Lohin = lazy(()=>import("../pages/login/Lohin"))
export let Membership = lazy(()=>import("../pages/membership/Membership"))
export let Signup = lazy(()=>import("../pages/signup/Signup"))
export let Checkout = lazy(()=>import("../pages/checkout/Checkout"))