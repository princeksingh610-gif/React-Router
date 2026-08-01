import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Contact from "./components/Contact/Contact";


import {
  RouterProvider,
  createBrowserRouter,
} from 'react-router-dom'

import Layout from './layout.jsx'
import Home from './components/Home/Home'
import About from './components/About/About'
import Github from './components/Github/Github'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, 
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
       {
    path: "contact",
    element: <Contact />,
  },
   {
    path: "Github",
    element: <Github />,
  },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
