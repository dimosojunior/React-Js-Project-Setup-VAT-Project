import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { EndPoint } from "../Constants/Links";
import ClipLoader from "react-spinners/ClipLoader";

const PostCategories = () => {
  const [queryset, setQueryset] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [endReached, setEndReached] = useState(false);
  const [error, setError] = useState("");
  const [JumlaYaWote, setJumlaYaWote] = useState(0);

  const userToken = localStorage.getItem("userToken");

  // fetch function
  const getItems = useCallback(async () => {
    if (endReached || isLoading) return;

    try {
      setIsLoading(true);
      setError("");

      const res = await axios.get(
        `${EndPoint}/Apis/GetAllPostCategoryView/?page=${currentPage}&page_size=5`,
        {
          headers: {
            Authorization: `Token ${userToken}`,
          },
        }
      );

      if (res.data.queryset && res.data.queryset.length > 0) {
        setQueryset((prev) => [...prev, ...res.data.queryset]);
        setJumlaYaWote(res.data.JumlaYaWote);
        setCurrentPage((prev) => prev + 1);
      } else {
        setEndReached(true);
      }
    } catch (err) {
      console.error("FETCH ERROR:", err);
      setError("Failed to load data, try again...");
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, endReached, isLoading, userToken]);

  useEffect(() => {
    getItems();
  }, [getItems]);

  // scroll pagination (infinite scroll)
  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target.documentElement;
    if (scrollTop + clientHeight >= scrollHeight - 10) {
      getItems();
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [getItems]);

  return (
    <section className="w3l-courses">
      <div className="blog pb-5" id="courses">
        <div className="container py-lg-5 py-md-4 py-2">
          <h5 className="title-small text-center mb-1">Join our learn Courses</h5>
          <h3 className="title-big text-center mb-sm-5 mb-4">
            Featured Online <span>Courses</span>
          </h3>

          {/* Loader Overlay */}
          {isLoading && (
            <div
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(255,255,255,0.8)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 9999,
              }}
            >
              <ClipLoader color="#007bff" size={60} />
              <p className="mt-3">Please wait...</p>
            </div>
          )}

          {/* Error Loader Overlay */}
          {error && (
            <div
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(255,255,255,0.9)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 9999,
              }}
            >
              <ClipLoader color="red" size={60} />
              <p className="mt-3">{error}</p>
            </div>
          )}

          <div className="row">
            {queryset.length > 0 ? (
              queryset.map((item, index) => (
                <div className="col-lg-4 col-md-6 item" key={item.id || index}>
                  <div className="card">
                    <div className="card-header p-0 position-relative">
                      <a href="#course-single" className="zoom d-block">
                        <img
                          className="card-img-bottom d-block"
                          src={item.CategoryImage || "../images/c1.jpg"}
                          alt={item.Category}
                        />
                      </a>
                      <div className="post-pos">
                        <a href="#reciepe" className="receipe blue">
                          {item.Category || "Category"}
                        </a>
                      </div>
                    </div>
                    <div className="card-body course-details">
                      <div className="price-review d-flex justify-content-between mb-1 align-items-center">
                        <p>${item.price || "Free"}</p>
                        <ul className="rating-star">
                          <li>
                            <span className="fa fa-star"></span>
                          </li>
                          <li>
                            <span className="fa fa-star"></span>
                          </li>
                          <li>
                            <span className="fa fa-star"></span>
                          </li>
                          <li>
                            <span className="fa fa-star"></span>
                          </li>
                          <li>
                            <span className="fa fa-star-o"></span>
                          </li>
                        </ul>
                      </div>
                      <a href="#course-single" className="course-desc">
                        {item.CategoryDescription || "Hakuna maelezo"}
                      </a>
                      <div className="course-meta mt-4">
                        <div className="meta-item course-lesson">
                          <span className="fa fa-clock-o"></span>
                          <span className="meta-value"> {item.Rate || "10"} hrs </span>
                        </div>
                        <div className="meta-item course-">
                          <span className="fa fa-user-o"></span>
                          <span className="meta-value"> {item.Category || "0"} </span>
                        </div>
                      </div>
                    </div>
                    <div className="card-footer">
                      <div className="author align-items-center">
                        <img
                          src={item.author_image || "../images/a1.jpg"}
                          alt=""
                          className="img-fluid rounded-circle"
                        />
                        <ul className="blog-meta">
                          <li>
                            <span className="meta-value mx-1">by</span>{" "}
                            <a href="#author">{item.author || "Anonymous"}</a>
                          </li>
                          <li>
                            <span className="meta-value mx-1">in</span>{" "}
                            <a href="#author">{item.Category || "Unknown"}</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              !isLoading && !error && <p className="text-center">Hakuna data kupatikana.</p>
            )}
          </div>

          <div className="mt-5 text-more">
            <p className="pt-md-3 sample text-center">
              Control your personal preference settings to get notified about
              appropriate courses
              <a href="courses.html">
                View All Courses{" "}
                <span className="pl-2 fa fa-long-arrow-right"></span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PostCategories;
