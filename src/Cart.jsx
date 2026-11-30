import { useEffect, useState } from "react";
import Navbar from "./Navbar";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  const currUser = localStorage.getItem("userId");
  const user =`cart_${currUser}`;

  useEffect(() => {

    const newcartitems = JSON.parse(localStorage.getItem(user)) || []
    
    setCartItems(newcartitems);
  },[])

  function removeItems(id){
    const newItems = cartItems.filter((item)=>item.id!=id);
    setCartItems(newItems);
    localStorage.setItem(user,JSON.stringify(newItems))
  }

  return (
   

    <>
      <Navbar></Navbar>
      <div className="container my-3">
        <h1 className="text-start text mb-3"><i class="bi bi-bag-check"></i> Cart</h1>

        {cartItems.map((item,index) => (
          
            <div key={item.id} className="row mx-0 my-3 border rounded shadow-sm p-3 bg-white">
            <div className="d-flex flex-column flex-md-row col-12 col-md-12 justify-content-between align-items-center text-center text-md-start gap-3">
              <div>
                <img className="p-1 img-fluid" style={{ maxHeight: "140px", maxWidth: "140px", objectFit: "contain" }} src={item.image}></img>
              </div>
              <div className="flex-grow-1 px-md-3">
                <p className="fw-semibold mb-1">{item.title}</p>
                <p className="text-muted mb-0">{item.price}</p>
              </div>
              <div>
                <a href="#" className="btn btn-sm mx-1"><i className="bi bi-cart3"></i> Register</a>
              </div>
              <div>
                <button className="btn btn-sm btn-danger px-3" onClick={()=>removeItems(item.id)}>remove</button>
              </div>
            </div>
          </div >
            
          ))}

      </div >
    </>
  );
}

export default Cart;
