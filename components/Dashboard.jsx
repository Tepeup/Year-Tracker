import React, { useState } from "react";
import moment from "moment";
import Calendar from "./Calendar";
import Nav from "./Nav";
import YearHeatmap from "./YearHeatmap";

export default function Dashboard(props) {
  const monthsArray = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const [view, setView] = useState("months");
  const currentYear = moment().year();
  const [year, setYear] = useState(currentYear);

  return (
    <div className="dashboard">
      <div className="dashboard__body">
        <Nav
          user={props.user}
          view={view}
          onViewChange={setView}
          year={year}
          currentYear={currentYear}
          onYearChange={setYear}
        />
        {view === "year" ? (
          <YearHeatmap user={props.user} year={year} />
        ) : (
          <div className={`cal-year ${view === "compact" ? "cal-year-mini" : ""}`}>
            {monthsArray.map((num, i) => (
              <Calendar
                month={num}
                index={i}
                year={year}
                user={props.user}
                key={i}
                mini={view === "compact"}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
