import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

function Explore() {
  const [skills, setSkills] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const loggedId = localStorage.getItem("userId");
  const navigate = useNavigate();
  const brandStyle = {
    backgroundColor: "#6f2dbd",
    color: "white",
  };

  // 1. Fetch all courses when the Explore page loads
  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await axios.get("http://localhost:3000/skills");
        setSkills(res.data);
      } catch (err) {
        console.log("Error fetching skills:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  // 2. Add to Cart with duplicate protection
  const addCart = async (course) => {
    if (!loggedId) {
      alert("Please log in to add courses to your cart.");
      return;
    }

    try {
      const oldData = await axios.get("http://localhost:4000/cart");
      const alreadyExists = oldData.data.some(
        (item) =>
          String(item.userid) === String(loggedId) &&
          String(item.courseid) === String(course.id)
      );

      if (alreadyExists) {
        alert("This course is already in your cart!");
        return;
      }

      await axios.post("http://localhost:4000/cart", {
        userid: loggedId,
        courseid: course.id,
        title: course.title,
        price: course.price,
        image: course.image,
      });

      alert(`${course.title} added to cart!`);
    } catch (err) {
      console.log("Error adding to cart:", err);
    }
  };

  // 3. Filter courses by search query
  const filteredSkills = skills.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Navbar />

      {/* Coursera-style Hero Header */}
      <div className="bg-light border-bottom py-4 mb-4">
        <div className="container">
          <div className="row align-items-center g-3">
            <div className="col-md-7 text-start">
              <h2 className="fw-bold mb-1">Explore All Courses</h2>
              <p className="text-muted mb-0">
                Build in-demand skills with hands-on courses from Growza.
              </p>
            </div>
            <div className="col-md-5">
              <div className="input-group shadow-sm">
                <span className="input-group-text bg-white border-end-0">
                  <i className="bi bi-search text-muted"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Search courses (e.g., Python, Java, UI)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Catalog Grid */}
      <div className="container mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="text-muted fw-semibold">
            Showing {filteredSkills.length} {filteredSkills.length === 1 ? "course" : "courses"}
          </span>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
            <p className="mt-2 text-muted">Loading courses...</p>
          </div>
        ) : filteredSkills.length === 0 ? (
          <div className="text-center py-5 border rounded bg-light">
            <h5>No courses found matching "{searchTerm}"</h5>
            <button
              className="btn btn-sm btn-outline-secondary mt-2"
              onClick={() => setSearchTerm("")}
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="row g-4">
            {filteredSkills.map((item) => (
              <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <div className="card h-100 shadow-sm border-0 rounded-3 overflow-hidden">
                  {/* Course Thumbnail */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="card-img-top"
                    style={{ height: "160px", objectFit: "cover" }}
                  />

                  {/* Course Details */}
                  <div className="card-body d-flex flex-column text-start">
                    <div className="mb-2">
                      <span className="badge bg-light text-dark border">
                        Course
                      </span>
                    </div>

                    <h5 className="card-title fw-bold text-capitalize mb-1">
                      {item.title}
                    </h5>
                    <p className="card-text text-muted small flex-grow-1">
                      {item.desc}
                    </p>

                    {/* Rating & Metadata */}
                    <div className="small text-warning mb-2">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-half"></i>
                      <span className="text-muted ms-1">(4.8)</span>
                    </div>

                    <hr className="my-2" />

                    {/* Price & Actions */}
                    <div className="d-flex justify-content-between align-items-center pt-1">
                      <span className="fw-bold fs-5 text-dark">{item.price}</span>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-sm btn-outline-success"
                          onClick={() => addCart(item)}
                          title="Add to Cart"
                        >
                          <i className="bi bi-bag-plus"></i> Cart
                        </button>
                        <button
                          style={brandStyle}
                          className="btn btn-sm"
                          onClick={() => {navigate(`/register/${loggedId}/${item.id}`)}}
                        >
                          Register
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Explore;
