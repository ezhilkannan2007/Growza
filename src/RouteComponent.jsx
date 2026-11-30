import Login from './Login.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx';
import Cart from './Cart.jsx';

const router = createBrowserRouter([
    {
      path : "/",
      element :<Login />
    },
    {
      path : "/home",
      element :<App />
    },
    {
      path:"/cart",
      element : <Cart />
    },
  ]);
  
function RouteComponent() {
  
  return(
    <RouterProvider router={router}></RouterProvider>
  );
}

export default RouteComponent