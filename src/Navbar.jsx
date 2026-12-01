import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const styles = {
    color : "#6f2dbd"
  }
  const button = {
    color:"white",
    backgroundColor : "#6f2dbd"
  }

  const userid = localStorage.getItem("userId");

  const navigate = useNavigate()

  function handleLogout(){
    localStorage.removeItem("userId");
    navigate("/");
  }
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-light rounded shadow m-1 mt-2">
      <div className="container-xl">
        <Link to={`/home/${userid}`} className="text-dark navbar-brand"><b><i style={styles} className="bi bi-mortarboard-fill"></i> Grow<span style={styles}>za</span></b></Link>

        <button className="navbar-toggler " data-bs-target=".links" data-bs-toggle="collapse"><span className="navbar-toggler-icon"></span></button>
        
        <div id="links" className="text links collapse navbar-collapse justify-content-end">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="text nav-link" to={`/home/${userid}`}>Home</Link>
            </li>
            <li className="nav-item">
              <Link className="text nav-link" to={"/explore"}>Explore</Link>
            </li>
            <li className="nav-item">
              <Link className="text nav-link" to={"/mylearning"}>My Learning</Link>
            </li>
            <li className="nav-item">
              <Link className="text nav-link" to={`/cart/${userid}`}><i className="bi bi-bag-check"></i> Cart</Link>
            </li>
          </ul>
        </div>
        <div className="links collapse navbar-collapse justify-content-end">
          {!userid && <button className="btn btn-outline-success" onClick={()=>navigate("/")}>Login</button>}
          {userid && <div className="d-inline-flex align-items-center gap-2"><span style={button} className="d-inline-flex align-items-center gap-2 text-light px-3 py-1 rounded-pill shadow-sm"><i className="bi bi-person-circle fs-5"></i><span className="fw-semibold">{userid}</span></span><button className="btn btn-outline-danger" onClick={()=>handleLogout()}>Logout</button></div>}

          
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
