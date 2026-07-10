import React from "react";
import HeaderLogo from "../../Images/logo.png";
import './Header.css'

const Header = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container">
        <a className="navbar-brand" href="/">
          <img
            src={HeaderLogo}
            alt="Shahriardemy logo"
            style={{ height: "30px" }}
          />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a
                className="nav-link active"
                aria-current="page"
                href="/find-courses"
              >
                Find Courses
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/get-certified">
                Get Certified
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/subscribe">
                Subscribe
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/become-a-teacher">
                Become a Teacher
              </a>
            </li>
          </ul>
          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search for any course"
              aria-label="Search"
            />
            <button className="btn submit-design" type="submit">
              Search 
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Header;
