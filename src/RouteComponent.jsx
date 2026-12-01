import Login from './Login.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import Cart from './CartTemp.jsx';
import Explore from './Explore.jsx';
import Register from './Register.jsx';
import Mylearning from './Mylearning.jsx';

const router = createBrowserRouter([
    {
      path : "/",
      element :<Login />
    },
    {
      path : "/home/:userid",
      element :<App />
    },
    {
      path:"/cart/:userid",
      element : <Cart/>
    },
    {
      path:"/explore",
      element : <Explore />
    },
    {
      path :"/register/:userid/:courseid",
      element : <Register />
    },
    {
      path:"/mylearning",
      element:<Mylearning />
    }
  ]);
  
function RouteComponent() {
  
  return(
    <RouterProvider router={router}></RouterProvider>
  );
}

export default RouteComponent