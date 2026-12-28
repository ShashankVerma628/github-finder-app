import { Link, NavLink } from "react-router-dom";
import Identicon from "../Identicon";

function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <Link to="/" className="site-name">
          <Identicon seed="github finder" size={28} />
          GitHub Finder
        </Link>
        <nav aria-label="Main">
          <NavLink to="/" end>
            Search
          </NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
