import Header from "./Header.jsx";
import Sidebar from "./SideBar.jsx";
import { Outlet } from "react-router-dom";
import "../layout/Layout.css";

function Layout() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="content-area">
        <Header />
        <div className="content-wrap">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;
