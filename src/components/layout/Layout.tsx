import type React from "react";
import scss from "./layout.module.scss";
import Header from "./header/Header";
type ChildrenProps = {
  children: React.ReactNode;
};
const Layout = ({ children }: ChildrenProps) => {
  return (
    <div className={scss.layout}>
      <Header />
      <main>{children}</main>
    </div>
  );
};

export default Layout;
