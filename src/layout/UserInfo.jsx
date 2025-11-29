import React from "react";
import "../layout/UserInfo.css";
import userLinks from "../data/userLinks.js";

const UserInfo = () => {
  return (
    <>
      <ul className="user-info">
        {userLinks.map((link, index) => (
          <li tabIndex={0} className="user-info__item" key={index}>
            <div className="user-info__wrap">
              <img className="image" src={link.icon} />
              {link.title}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};

export default UserInfo;
