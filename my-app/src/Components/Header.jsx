import React, { useState, useEffect } from "react";
import axios from "axios";
import { EndPoint } from "../Constants/Links";

//const EndPoint = "https://twenzetuisrael.pythonanywhere.com";

function Header() {
  const currentTheme = localStorage.getItem("theme");
  if (currentTheme) {
    document.documentElement.setAttribute("data-theme", currentTheme);
  }

  const [checked, setChecked] = useState(currentTheme === "dark");
  const [userData, setUserData] = useState(null);
  const [userToken, setUserToken] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // vuta data kutoka localStorage
    const token = localStorage.getItem("userToken");
    const data = localStorage.getItem("userData");

    if (token && data) {
      setUserToken(token);
      try {
        setUserData(JSON.parse(data));
      } catch {
        setUserData(null);
      }
    }
  }, []);

  function changeTheme(e) {
    if (e.target.checked) {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
      setChecked(true);
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
      setChecked(false);
    }
  }

  const handleLogout = async () => {
    try {
      if (!userToken) return;

      // Piga API ya logout
      const response = await axios.post(
        `${EndPoint}/Account/logout_user/`,
        null,
        {
          headers: {
            Authorization: `Token ${userToken}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 200) {
        // Clear localStorage
        localStorage.removeItem("userToken");
        localStorage.removeItem("userData");
        setUserData(null);
        setUserToken(null);

        // redirect
        window.location.href = "/auth";
      } else {
        console.log("Failed to logout");
      }
    } catch (error) {
      console.error("Error while logging out:", error);
    }
  };

  return (
    <div>
      {/*header*/}
      <header id="site-header" className="fixed-top">
        <div className="container">
          <nav className="navbar navbar-expand-lg navbar-dark stroke">
            <h1>
              <a className="navbar-brand" href="/">
                <span className="bi bi-list"></span>
                Study Course
                <span className="logo">Journey to success</span>
              </a>
            </h1>

            <button
              className="navbar-toggler collapsed bg-gradient"
              type="button"
              data-toggle="collapse"
              data-target="#navbarTogglerDemo02"
              aria-controls="navbarTogglerDemo02"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon fa icon-expand fa-bars"></span>
              <span className="navbar-toggler-icon fa icon-close fa-times"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarTogglerDemo02">
              <ul className="navbar-nav mx-lg-auto">
                <li className="nav-item active">
                  <a className="nav-link" href="/">
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/about">
                    About
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/courses">
                    Courses
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/contact">
                    Contact
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/auth">
                    Auth
                  </a>
                </li>
              </ul>

              {/* search */}
              <div className="search-right">
                <a href="#search" title="search">
                  <span className="fa fa-search" aria-hidden="true"></span>
                </a>
                <div id="search" className="pop-overlay">
                  <div className="popup">
                    <form action="error.html" method="GET" className="search-box">
                      <input type="search" placeholder="Search" name="search" required autoFocus />
                      <button type="submit" className="btn">
                        <span className="fa fa-search" aria-hidden="true"></span>
                      </button>
                    </form>
                  </div>
                  <a className="close" href="#close">&times;</a>
                </div>
              </div>

              {/* user login/logout */}
              <div className="top-quote mr-lg-2 text-center">
                {userToken && userData ? (
                  <div>
                    <span className="mr-3">
                      👋
                      <strong
                        style={{
                          color: "white",
                          fontWeight: "bold",
                        }}
                      >
                        {userData.first_name || userData.username}
                      </strong>
                    </span>
                    <button
                      onClick={() => setShowModal(true)}
                      className="btn btn-danger btn-sm"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <a href="/auth" className="btn login mr-2">
                    <span className="fa fa-user"></span> login
                  </a>
                )}
              </div>
            </div>

            {/* toggle switch */}
            <div className="mobile-position">
              <nav className="navigation">
                <div className="theme-switch-wrapper">
                  <label className="theme-switch" htmlFor="checkbox">
                    <input
                      type="checkbox"
                      id="checkbox"
                      checked={checked}
                      onChange={changeTheme}
                    />
                    <div className="mode-container py-1">
                      <i className="gg-sun"></i>
                      <i className="gg-moon"></i>
                    </div>
                  </label>
                </div>
              </nav>
            </div>
          </nav>
        </div>
      </header>

      {/* Logout Modal */}
      {showModal && (
        <div
          className="modal"
          style={{
            display: "flex",
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.3)",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "8px",
              minWidth: "300px",
              textAlign: "center",
            }}
          >
            <h5>
              Hello {userData ? userData.username : ""}
            </h5>
            <p>Unahitaji kutoka kwenye programu?</p>
            <div style={{ marginTop: "20px" }}>
              <button
                className="btn btn-secondary mr-2"
                onClick={() => setShowModal(false)}
              >
                NO
              </button>
              <button className="btn btn-danger" onClick={handleLogout}>
                YES
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Header;
