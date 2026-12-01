import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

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
  const navigate = useNavigate();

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

  const addCart = async ()=>{
    const oldData = await axios.get("http://localhost:4000/cart")

    const items = oldData.data.some((item)=>String(item.userid)==String(props.userid)&&String(item.courseid)== String(props.id))
    
    if(!items){
      axios.post("http://localhost:4000/cart",{
      "userid":props.userid,
      "courseid" : props.id,
      "title":props.title,
      "price":props.price,
      "image":props.image})
    .then(alert("added"))
    .catch(err => {console.log("Error Occured "+err)})
      }
      else{
        alert("already added to cart")
      }
  }

  return(
    
      <div className="col-6 col-md-4 col-lg-3 mb-3">
  <div className="card h-100 shadow-sm p-1 p-sm-2">
    <img
      src={props.image}
      style={styles}
      alt={props.title || "react course"}
      className="card-img-top rounded"
    />
    <div className="card-body d-flex flex-column p-2">
      <h6 className="card-title text-start fw-semibold mb-1">{props.title}</h6>
      <p className="card-text text-start text-danger small mb-2">
        <i className="bi bi-clock-history me-1"></i>only {remaining} left
      </p>

      {/* Price & Action Buttons */}
      <div className="mt-auto pt-2 border-top">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h6 className="fw-bold mb-0">{props.price}</h6>
        </div>

        <div className="d-flex flex-column flex-sm-row gap-1 gap-sm-2">
          <button
            type="button"
            style={button}
            onClick={() => navigate(`/register/${props.userid}/${props.id}`)}
            className="btn btn-sm flex-grow-1"
          >
            <i className="bi bi-cart3 me-1"></i>Register
          </button>
          <button
            type="button"
            className="btn btn-sm btn-success rounded"
            onClick={addCart}
          >
            Cart
          </button>
        </div>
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