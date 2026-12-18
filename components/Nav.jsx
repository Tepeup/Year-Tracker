import { auth } from "../firebase/firebase.utils";
import styles from "../styles/Home.module.css";
import {
  faSignOutAlt,
  faTh,
  faThList,
  faEdit,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export default function Nav(props) {
  const displayName = props.user.displayName
    ? props.user.displayName
    : props.user.isAnonymous
    ? "Guest"
    : "Welcome";

  return (
    <nav className={styles.nav}>
      <div className="nav-inner">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">Pixelated Year</span>
        </div>
        <div className="nav-actions">
          <button
            title="Toggle View"
            className="mini-button"
            onClick={props.miniClick}
            aria-label={props.mini ? "Switch to yearly view" : "Switch to overview"}
          >
            {props.mini ? (
              <FontAwesomeIcon icon={faThList} />
            ) : (
              <FontAwesomeIcon icon={faTh} />
            )}
          </button>
          <span className="nav-user">{displayName}</span>
          <button
            title="Sign Out"
            className="signout-button"
            onClick={() => auth.signOut()}
            aria-label="Sign out"
          >
            <FontAwesomeIcon icon={faSignOutAlt} />
          </button>
        </div>
      </div>
    </nav>
  );
}
