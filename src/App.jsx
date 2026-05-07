import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "./pages/Layout"
import { Suspense } from "react"
import { Blog, Checkout, Couresditail, Home, Lohin, Membership, Signup } from "./router/router"
import CircularProgress from '@mui/material/CircularProgress';
import Coures from "./pages/coures/Coures";


const App = () => {

  let route = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Home />
            </Suspense>
          )
        },
        {
          path: "/coures",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Coures />
            </Suspense>
          )
        },
        {
          path: "/couresditail",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Couresditail />
            </Suspense>
          )
        },
        {
          path: "/membership",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Membership />
            </Suspense>
          )
        },
        {
          path: "/blog",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Blog />
            </Suspense>
          )
        },
        {
          path: "/checkout",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Checkout />
            </Suspense>
          )
        },
      ]
    },
    {
      path: "/login",
      element: (
        <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
          <Lohin />
        </Suspense>
      )
    },
    {
      path: "/signup",
      element: (
        <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
          <Signup />
        </Suspense>
      )
    },
  ])

  return <RouterProvider router={route} />
}

export default App