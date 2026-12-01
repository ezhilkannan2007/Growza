import axios from "axios";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";

function Mylearning() {
  const [skills, setSkills] = useState([]);
  const loggedInUserId = localStorage.getItem("userId");

  useEffect(() => {
    axios
      .get("http://localhost:4000/registered")
      .then((res) => {
        const userSkills = res.data.filter(
          (item) => String(item.userId) === String(loggedInUserId)
        );
        setSkills(userSkills);
      })
      .catch((err) => console.log(err));
  }, [loggedInUserId]);

  const removeItems = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/registered/${id}`);
      setSkills((prev) => prev.filter((item) => item.id !== id));
      alert("Course Unenrolled!");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Navbar></Navbar>
      <div className="container my-3">
        <h1 className="text-start text mb-3">
          <i className="bi bi-bookmark-check-fill"></i> My Learning
        </h1>

        {skills.length === 0 ? (
          <p className="text-muted">You haven't enrolled in any courses yet.</p>
        ) : (
          skills.map((item) => (
            <div key={item.id}>
              <div className="row mx-0 my-3 border rounded shadow-sm p-3 bg-white">
                <div className="d-flex flex-column flex-md-row col-12 col-md-12 justify-content-between align-items-center text-center text-md-start gap-3">
                  <div>
                    <img
                      className="p-1 img-fluid"
                      style={{ maxHeight: "140px", maxWidth: "140px", objectFit: "contain" }}
                      src={item.image}
                      alt={item.title}
                    />
                  </div>
                  <div className="flex-grow-1 px-md-3">
                    <p className="fw-semibold mb-1">{item.title}</p>
                  </div>

                  <div>
                    <button
                      className="btn btn-sm btn-danger px-3"
                      onClick={() => removeItems(item.id)}
                    >
                      Unenroll
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Mylearning;
