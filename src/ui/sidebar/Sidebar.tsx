import { Link } from "react-router-dom";
import scss from "./sidebar.module.scss";
import { useState } from "react";
const Sidebar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  return (
    <div className={`${scss.sidebar} ${isOpen ? scss.opened : scss.closed}`}>
      <span onClick={() => setIsOpen(!isOpen)} className={scss.open}>
        {isOpen ? "<" : ">"}
      </span>
      <Link to="add">Add</Link>
      <Link to="list">List</Link>
      <Link to="orders">Orders</Link>
      <Link to="user-list">Users List</Link>
    </div>
  );
};

export default Sidebar;
