import { StrictMode } from 'react'
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import CollectionsPage from './Pages/CollectionsPage.jsx';
import ReservasPage from './Pages/ReservasPage.jsx';
import TelasPages from './Pages/TelasPages.jsx';
import ShopPage from './Pages/ShopPage.jsx';
import ContactPage from './Pages/ContactPage.jsx';
import AboutUs from './Pages/AboutUs.jsx';


const router = createBrowserRouter([
  {
    path: "/collections",
    element: <CollectionsPage />,
  },
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/tienda",
    element: <ShopPage />,
  },
  {
    path: "/contact",
    element: <ContactPage />,
  },
  {
    path: "/sobre-nosotros",
    element: <AboutUs />,
  },

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
