import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './pages/Home/Home.jsx';
import Cart from './pages/Cart/Cart.jsx';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder.jsx';
import ReactDOM from "react-dom/client";
import StoreContextProvider from './context/StoreContext.jsx';
// const router = createBrowserRouter([
//   {
//     // المسار الرئيسي يستخدم المكون App ليكون الهيكل (Navbar + Content)
//     path: "/",
//     element: <App />, 
//     children: [
//       {
//         index: true, // يمثل المسار الرئيسي "/"
//         element: <Home />,
//       },
//       {
//         path: "/cart", // المسار سيكون "/cart"
//         element: <Cart />,
//       },
//       {
//         path: "/order", // المسار سيكون "/order"
//         element: <PlaceOrder />,
//       },
//     ],
//   },
// ]);

createRoot(document.getElementById('root')).render(
   <BrowserRouter>
    <StoreContextProvider>
   <App/>
   </StoreContextProvider>
  
   </BrowserRouter>
  
  
)
