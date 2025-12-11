import React from "react";
function Navbar() {
  return (
    <nav
      class="navbar navbar-expand-lg   py-2 px-5 border-bottom"
      style={{ backgroundColor: "#FFF" }}
    >
      <div className="row">
        <div className="col">
          <a class="navbar-brand" href="#">
            <img src="media/images/logo.svg" style={{ width: "25%" }} />
          </a>
        </div>
        <div className="col nav-item">
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <form class="form-inline my-2 my-lg-0">
              <ul class="navbar-nav mr-auto">
                <li class="nav-item active mx-3">
                  <a class="nav-link" href="#">
                    Home
                  </a>
                </li>
                <li class="nav-item active mx-3">
                  <a class="nav-link" href="#">
                    About
                  </a>
                </li>
                <li class="nav-item active mx-3">
                  <a class="nav-link" href="#">
                    Products
                  </a>
                </li>
                <li class="nav-item active mx-3">
                  <a class="nav-link" href="#">
                    Pricing
                  </a>
                </li>
                <li class="nav-item active mx-3">
                  <a class="nav-link" href="#">
                    Support
                  </a>
                </li>
              </ul>
            </form>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
