import React, { useState } from "react";
import Calendar from "./Calendar";
import Nav from "./Nav";

export default function Dashboard(props) {
  const monthsArray = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const [miniView, setMiniView] = useState(false);

  return (
    <div className="dashboard">
      <div className="dashboard__body">
        <Nav
          user={props.user}
          miniClick={() => setMiniView((current) => !current)}
          mini={miniView}
        />
        <div className={`cal-year ${miniView && "cal-year-mini"}`}>
          {monthsArray.map((num, i) => (
            <Calendar
              month={num}
              index={i}
              user={props.user}
              key={i}
              mini={miniView}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
