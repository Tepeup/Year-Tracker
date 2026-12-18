import React, { useState } from "react";
import Slider from "@material-ui/core/Slider";
import { withStyles } from "@material-ui/core/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBiking,
  faDumbbell,
  faEllipsisH,
  faRunning,
  faSwimmer,
} from "@fortawesome/free-solid-svg-icons";

const CustomSlider = withStyles({
  root: {
    color: "#FFFFFF",
    height: 8,
    padding: "20px 0 34px",
  },
  thumb: {
    height: 20,
    width: 20,
    backgroundColor: "#fff",
    border: "3px solid currentColor",
    marginTop: -7,
    marginLeft: -10,
    "&:focus, &:hover, &$active": {
      boxShadow: "0 0 0 8px rgba(255,255,255,.16)",
    },
  },
  active: {},
  valueLabel: {
    left: "calc(-50% + 4px)",
  },
  track: {
    height: 6,
    borderRadius: 4,
  },
  rail: {
    height: 6,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,.3)",
  },
  mark: {
    display: "none",
  },
  markLabel: {
    color: "rgba(255,255,255,.72)",
    fontSize: 11,
  },
})(Slider);

const activities = [
  { value: 1, label: "Run", icon: faRunning },
  { value: 2, label: "Lift", icon: faDumbbell },
  { value: 3, label: "Swim", icon: faSwimmer },
  { value: 4, label: "Cycle", icon: faBiking },
  { value: 5, label: "Other", icon: faEllipsisH },
];

const intensityNames = ["Gentle", "Light", "Steady", "Strong", "Intense"];
const colorPalette = ["#556171", "#ede900", "#ff8606", "#e83b36", "#600538"];
const rgbColors = [
  "rgb(85, 97, 113)",
  "rgb(237, 233, 0)",
  "rgb(255, 134, 6)",
  "rgb(232, 59, 54)",
  "rgb(96, 5, 56)",
];

export default function WorkoutModal(props) {
  const marks = [1, 2, 3, 4, 5].map((value) => ({ value, label: `${value}` }));
  const dayData = props.calendar[props.week][props.weekDay];
  const storedColor = rgbColors.includes(dayData.colorCode)
    ? colorPalette[rgbColors.indexOf(dayData.colorCode)]
    : dayData.colorCode;
  const storedIntensity = colorPalette.indexOf(storedColor) + 1;
  const [value, setValue] = useState(storedIntensity || 1);
  const [input, setInput] = useState(dayData.notes || "");
  const [icon, setIcon] = useState(dayData.workout || 1);

  const handleSubmit = (event) => {
    event.preventDefault();
    props.submit(
      props.weekDay,
      props.week,
      colorPalette[value - 1],
      icon,
      input
    );
  };

  return (
    <div
      className="workout-modal"
      style={{ "--intensity-color": colorPalette[value - 1] }}
    >
      <section className="modal-content" aria-labelledby="workout-title">
        <header className="modal-header">
          <div>
            <span className="modal-eyebrow">Daily check-in</span>
            <h1 id="workout-title">{props.month} {props.day}</h1>
          </div>
          <button
            className="modal-close"
            type="button"
            onClick={props.close}
            aria-label="Close check-in"
          >
            <span aria-hidden="true">&#10005;</span>
          </button>
        </header>

        <section className="modal-section" aria-labelledby="activity-heading">
          <div className="modal-section-heading">
            <span className="section-number">01</span>
            <div>
              <h2 id="activity-heading">What did you do?</h2>
              <p>Choose the activity that fits your day.</p>
            </div>
          </div>
          <div className="activity-options" role="group" aria-label="Activity">
            {activities.map((activity) => (
              <button
                type="button"
                key={activity.value}
                className={`activity-option ${
                  icon === activity.value ? "activity-option-active" : ""
                }`}
                aria-pressed={icon === activity.value}
                onClick={() => setIcon(activity.value)}
              >
                <FontAwesomeIcon icon={activity.icon} aria-hidden="true" />
                <span>{activity.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="modal-section" aria-labelledby="intensity-heading">
          <div className="modal-section-heading intensity-heading">
            <span className="section-number">02</span>
            <div>
              <h2 id="intensity-heading">How intense was it?</h2>
              <p>Move the slider to match your effort.</p>
            </div>
            <span className="intensity-value">
              {value} <small>/ 5</small>
            </span>
          </div>
          <div className="intensity-control">
            <CustomSlider
              valueLabelDisplay="off"
              aria-label="Workout intensity"
              value={value}
              onChange={(event, nextValue) => setValue(nextValue)}
              step={1}
              marks={marks}
              min={1}
              max={5}
            />
            <div className="intensity-caption" aria-live="polite">
              <span>{intensityNames[value - 1]}</span>
              <span>Effort level</span>
            </div>
          </div>
        </section>

        <section className="modal-section notes-section">
          <div className="modal-section-heading">
            <span className="section-number">03</span>
            <div>
              <h2>Anything to note?</h2>
              <p>Capture a thought or a small win from today.</p>
            </div>
          </div>
          <label className="notes-label" htmlFor="workout-notes">
            Notes <span>Optional</span>
          </label>
          <textarea
            id="workout-notes"
            className="modal-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="How did it feel?"
          />
        </section>

        <form className="workout-form" onSubmit={handleSubmit}>
          <button className="modal-submit" type="submit">
            Save check-in <span aria-hidden="true">→</span>
          </button>
        </form>
      </section>
    </div>
  );
}
