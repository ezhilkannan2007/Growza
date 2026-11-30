import { useState } from "react";
import { Link } from "react-router-dom";

function SkillsCard(props){

  const styles = {
    height : "150px",
    width : "100%",
  }
  
  const button = {
    color:"white",
    backgroundColor : "#6f2dbd"
  }

  const [remaining , setRemaining] = useState(5);

  function reduceRemain(title){
    if (remaining>0){
      alert(`Course : ${title} , Registered Successfully!`)
      let newremaining = remaining-1;
      setRemaining(newremaining);
    }
    else{
      alert(`Sorry Course ${title} full,Try other courses`)
    }
  }

  function addToCart(){

    const currUser = localStorage.getItem("userId");
    const user = `cart_${currUser}`; //if 101 means cart_101
    const cartitems = JSON.parse(localStorage.getItem(user)) || [];

    let alreadyfound = cartitems.find((item)=>{
      if(String(item.id)==String(props.id)){
        console.log("cart item already found");
        alert("Course already in cart!")
        return true;}
      else{
        alert("Course added to cart!")
        console.log("cart item not found");
        return false ; 
      }
    })

    if(!alreadyfound){
      const newItem = {
      id : props.id,
      title:props.title,
      price:props.price,
      image:props.image
    }
      cartitems.push(newItem);
      localStorage.setItem(user,JSON.stringify(cartitems));
    }
  }

  return(
    
      <div className=" col-6 col-md-3 flex-shrink-0">
            <div className="card p-1">
              <img src={props.image} style={styles} alt="react course" className="card-img-top rounded"/>
              <div className="card-body">
                <h6 className="card-title text-start">{props.title}</h6>
                <p className="card-text text-start text-danger pb-1"><i className="bi bi-clock-history"></i> only {remaining} left</p>
                <div className="d-flex justify-content-between overflow-x-auto">
                  <h6 className="fw-bold text-start pt-2">{props.price}</h6>
                  <a href="#" style={button} onClick={()=>reduceRemain(props.title)} className="btn btn-sm mx-1"><i className="bi bi-cart3"></i> Register</a>
                  <button className="btn btn-sm btn-success rounded m-1" onClick={addToCart}>cart</button>
                  <button className="btn btn-sm btn-danger rounded m-1" onClick = {()=>props.deleteCard(props.id)}><i className="bi bi-x"></i></button>
                </div>
              </div>
            </div>
          </div>


    
  );
}
SkillsCard.defaultProps = {
  title :"loading",
  desc : "Content loading",
  price :"..."
}

export default SkillsCard;