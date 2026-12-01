import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import axios from "axios"
import { Link, useNavigate, useParams } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const {userid} = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    axios.get(`http://localhost:4000/cart`)
    .then((data)=>setCartItems(data.data))
    .catch(err => {"Error occured "+err})

  },[cartItems])

  const removeItems  = async (id)=>{
    
    console.log("Courseid" +id)
    axios.delete(`http://localhost:4000/cart/${id}`)
    .then(data=>console.log(data))
    .catch(err => "An error occured "+err)
  }

  return (
   

    <>
      <Navbar></Navbar>
      <div className="container my-3">
        <h1 className="text-start text mb-3"><i className="bi bi-bag-check"></i> Cart</h1>

        {cartItems.map((item,index) => (
          <div key={item.id}>
            {(item.userid == userid)&&
            <div  className="row mx-0 my-3 border rounded shadow-sm p-3 bg-white">
            <div className="d-flex flex-column flex-md-row col-12 col-md-12 justify-content-between align-items-center text-center text-md-start gap-3">
              <div>
                <img className="p-1 img-fluid" style={{ maxHeight: "140px", maxWidth: "140px", objectFit: "contain" }} src={item.image}></img>
              </div>
              <div className="flex-grow-1 px-md-3">
                <p className="fw-semibold mb-1">{item.title}</p>
                <p className="text-muted mb-0">{item.price}</p>
              </div>
              <div>
                <a onClick={()=>navigate(`/register/${userid}/${item.courseid}`)} className="btn btn-sm mx-1"><i className="bi bi-cart3"></i> Register</a>
              </div>
              <div>
                <button className="btn btn-sm btn-danger px-3" onClick={()=>removeItems(item.id)}>remove</button>
              </div>
            </div>
          </div >}
          </div>            
          ))}

      </div >
    </>
  );
}

export default Cart;
