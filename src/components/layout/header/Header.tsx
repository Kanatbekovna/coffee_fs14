import { Link } from "react-router-dom";
import scss from "./header.module.scss";
const Header = () => {
  return (
    <header className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <img src="/logo.png" alt="logo" />
          <nav>
            <Link to="/">Menu</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/admin">Admin</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
