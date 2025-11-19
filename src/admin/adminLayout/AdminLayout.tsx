import { Outlet } from "react-router-dom";
import Sidebar from "../../ui/sidebar/Sidebar";
import scss from "./adminLayout.module.scss";
const AdminLayout = () => {
  return (
    <section className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <div className={scss.sidebar}>
            <Sidebar />
          </div>
          <main>
            <Outlet />
          </main>
        </div>
      </div>
    </section>
  );
};

export default AdminLayout;
