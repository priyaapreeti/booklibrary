import { NavLink } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";

const NavigationBar = () => {
  const { isAuthenticated, user, token, initialized, login, logout } =
    useAuth();
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark main-color py-3">
        <div className="container-fluid">
          <span className="navbar-brand">Luv 2 Read</span>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle Navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/search">
                  Search Books
                </NavLink>
              </li>
            </ul>
            <ul className="navbar-nav ms-auto">
              {isAuthenticated ? (
                <>
                  <li className="navbar-text text-light me-3">
                    <span> Hello, {user?.name || user?.userName}</span>
                  </li>
                  <li>
                    <button className="btn btn-outline-light" onClick={logout}>
                      Sign Out
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <button className="btn btn-outline-light" onClick={login}>
                      Sign in
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default NavigationBar;
