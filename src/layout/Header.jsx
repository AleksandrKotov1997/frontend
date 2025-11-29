import Button from "../components/UI/Button.jsx";
import "../layout/Header.css";

function Header() {
  return (
    <>
      <div className="header">
        <h2 className="header-logo">Notifications</h2>

        <div>
          <Button
            text="create Notifications"
            className="button"
            type="button"
            onClick={() => {}}
          />
        </div>
      </div>
    </>
  );
}

export default Header;
