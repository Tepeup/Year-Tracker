import { auth } from "../firebase/firebase.utils";
import styles from "../styles/Home.module.css";
import {
  faSignOutAlt,
  faCalendarAlt,
  faTh,
  faThList,
  faChartBar,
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
          <select
            className="year-select"
            aria-label="Select year to view"
            value={props.year}
            onChange={(event) => props.onYearChange(Number(event.target.value))}
          >
            {Array.from(
              { length: props.currentYear - 1999 },
              (_, index) => props.currentYear - index
            ).map((year) => (
              <option value={year} key={year}>
                {year}
              </option>
            ))}
          </select>
          <div className="view-switcher" role="group" aria-label="Calendar view">
            <button
              type="button"
              className={`view-option ${props.view === "months" ? "view-option-active" : ""}`}
              title="Month cards"
              aria-label="Month cards"
              aria-pressed={props.view === "months"}
              onClick={() => props.onViewChange("months")}
            >
              <FontAwesomeIcon icon={faCalendarAlt} />
            </button>
            <button
              type="button"
              className={`view-option ${props.view === "compact" ? "view-option-active" : ""}`}
              title="Compact months"
              aria-label="Compact months"
              aria-pressed={props.view === "compact"}
              onClick={() => props.onViewChange("compact")}
            >
              <FontAwesomeIcon icon={faThList} />
            </button>
            <button
              type="button"
              className={`view-option ${props.view === "year" ? "view-option-active" : ""}`}
              title="Year pixels"
              aria-label="Year pixels"
              aria-pressed={props.view === "year"}
              onClick={() => props.onViewChange("year")}
            >
              <FontAwesomeIcon icon={faChartBar} />
            </button>
          </div>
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
