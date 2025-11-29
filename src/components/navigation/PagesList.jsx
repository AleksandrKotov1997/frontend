import React from "react";
import pageLinks from "../../data/pageLinks.js";
import "../../components/navigation/PageList.css";

const PagesList = () => {
  return (
    <ul className="list">
      {pageLinks.map((link, index) => (
        <li tabIndex={0} className="list-item" key={index}>
          <div className="list-wrap">
            <img className="image" src={link.icon} />
            {link.title}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default PagesList;
