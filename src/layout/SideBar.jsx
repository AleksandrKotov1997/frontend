import PagesList from "../components/navigation/PagesList.jsx";
import Button from "../components/UI/Button.jsx";
import UserInfo from "./UserInfo.jsx";
import "../layout/SideBar.css";
import "../components/UI/Button.css";

function SideBar() {
  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-logo__wrap">
          <img className="logo" src="/icons/main-logo.webp" alt="logo" />
        </div>
        <Button
          text="new inspection"
          type="button"
          className="button"
          icon="/icons/plus.png"
          onClick={() => {}}
        />

        <div>
          <PagesList />
        </div>
      </div>

      <div>
        <UserInfo />
      </div>
    </aside>
  );
}

export default SideBar;
