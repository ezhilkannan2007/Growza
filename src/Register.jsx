import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Register() {
  const [skills, setSkills] = useState(null);
  const [oldskills,setOldskills] = useState([]);
  const { userid, courseid } = useParams(); // <-- lowercase 'userid'
  const navigate = useNavigate();
  let alreadyreg = false;

  useEffect(() => {
    axios
      .get(`http://localhost:3000/skills/${courseid}`)
      .then((data) => setSkills(data.data))
      .catch((err) => console.log(err));
  }, [courseid]);

  const register = async (uid, cid,i,t) => {
  try {
    const res = await axios.get("http://localhost:4000/registered");

    const isAlreadyRegistered = res.data.some(
      (item) =>
        String(item.userId) === String(uid) &&
        String(item.courseid) === String(cid)
    );

    // 3. Stop here if already registered
    if (isAlreadyRegistered) {
      alert("Already registered!");
      navigate(`/home/${userid}`);
      return;
    }

    // 4. Otherwise, register the course
    await axios.post("http://localhost:4000/registered", {
      userId: uid,
      courseid: cid,
      image : i,
      title:t
    });

    alert("Course registered");
    navigate(`/home/${userid}`);
  } catch (err) {
    console.log(err);
  }
};


  return (
    <>
      {skills && (
        <div
          className="container-fluid py-5 d-flex align-items-center"
          style={{ backgroundColor: "#f8fafc", minHeight: "100vh" }}
        >
          <div
            className="mx-auto rounded bg-white shadow-sm border overflow-hidden"
            style={{ maxWidth: "880px", width: "100%" }}
          >
            {/* Top Course Banner */}
            <div
              className="p-4 p-md-5 border-bottom"
              style={{ backgroundColor: "#eef2ff", borderColor: "#e0e7ff" }}
            >
              <div className="row align-items-center g-4">
                <div className="col-12 col-md-4 text-center">
                  <div className="bg-white rounded p-3 d-inline-block shadow-sm">
                    <img
                      src={skills.image}
                      alt={skills.title}
                      className="img-fluid rounded"
                      style={{ maxWidth: "180px" }}
                    />
                  </div>
                </div>

                <div className="col-12 col-md-8">
                  <span
                    className="badge mb-2 px-3 py-2"
                    style={{ backgroundColor: "#e0e7ff", color: "#4338ca" }}
                  >
                    Course Enrollment
                  </span>
                  <h3 className="fw-bold mb-2" style={{ color: "#1e1b4b" }}>
                    {skills.title}
                  </h3>
                  <p className="mb-0" style={{ lineHeight: "1.65", color: "#475569" }}>
                    {skills.desc}
                  </p>
                </div>
              </div>
            </div>

            {/* Course Highlights Bar */}
            <div className="px-4 py-3 bg-white border-bottom">
              <div className="row text-center text-md-start g-2">
                <div className="col-6 col-md-3">
                  <small className="text-muted d-block">Access</small>
                  <span className="fw-semibold" style={{ color: "#1e293b" }}>
                    Full Lifetime
                  </span>
                </div>
                <div className="col-6 col-md-3">
                  <small className="text-muted d-block">Pace</small>
                  <span className="fw-semibold" style={{ color: "#1e293b" }}>
                    Self-Paced
                  </span>
                </div>
                <div className="col-6 col-md-3">
                  <small className="text-muted d-block">Certificate</small>
                  <span className="fw-semibold" style={{ color: "#1e293b" }}>
                    Included
                  </span>
                </div>
                <div className="col-6 col-md-3">
                  <small className="text-muted d-block">Fee</small>
                  <span className="fw-semibold text-success">Free Enrollment</span>
                </div>
              </div>
            </div>

            {/* Bottom Action Footer */}
            <div
              className="px-4 py-3 d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3"
              style={{ backgroundColor: "#f8fafc" }}
            >
              <small className="text-muted">
                Enrolling with your logged-in account (ID: <strong>{userid}</strong>)
              </small>

              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-outline-danger px-4"
                  onClick={() => navigate(`/home/${userid}`)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn text-white px-4 fw-semibold"
                  onClick={() => register(userid, courseid,skills.image,skills.title)}
                  style={{ backgroundColor: "#4f46e5" }}
                >
                  Confirm & Register
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Register;
