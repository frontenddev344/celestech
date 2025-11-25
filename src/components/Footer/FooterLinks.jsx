import React from "react";
import { Link } from "react-router-dom";

const FooterLinks = ({ links, pathPrefix = "" }) => {
  return (
    <ul className="space-y-3">
      {links.map((link, index) => (
        <li key={index}>
          <Link
            to={`${pathPrefix}${link.toLowerCase()}`}
            className="text-white hover:text-theme transition-colors duration-200">
            {link}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default FooterLinks;
