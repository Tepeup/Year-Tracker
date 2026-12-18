import React, { useEffect, useMemo, useState } from "react";
import moment from "moment";
import firebase from "firebase/app";
import "firebase/firestore";

const intensityColors = [
  "#556171",
  "#ede900",
  "#ff8606",
  "#e83b36",
  "#600538",
];

const intensityLabels = [
  "Intensity 1",
  "Intensity 2",
  "Intensity 3",
  "Intensity 4",
  "Intensity 5",
];

export default function YearHeatmap(props) {
  const year = props.year;
  const monthNames = moment.months();
  const startDate = useMemo(
    () => moment([year, 0, 1]).startOf("week"),
    [year]
  );
  const weekCount = moment([year, 11, 31])
    .endOf("week")
    .diff(startDate, "weeks") + 1;
  const [dailyColors, setDailyColors] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    setLoadError("");

    const loadYear = async () => {
      try {
        const firestore = firebase.firestore();
        const snapshots = await Promise.all(
          monthNames.map((month) =>
            firestore
              .collection("Charts")
              .doc(props.user.id)
              .collection(`${year}`)
              .doc(month)
              .get()
          )
        );

        const colorsByDate = {};
        snapshots.forEach((snapshot, monthIndex) => {
          if (!snapshot.exists) return;

          const chartData = JSON.parse(snapshot.data().chartData);
          chartData.forEach((week) => {
            week.forEach((day) => {
              if (day.date > 0) {
                colorsByDate[`${monthIndex}-${day.date}`] =
                  day.colorCode || intensityColors[0];
              }
            });
          });
        });

        if (isMounted) {
          setDailyColors(colorsByDate);
          setLoadError("");
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Error loading year heatmap", error);
        if (isMounted) {
          setLoadError("Year view couldn't be loaded. Please try again.");
          setIsLoading(false);
        }
      }
    };

    loadYear();
    return () => {
      isMounted = false;
    };
  }, [props.user.id, year]);

  const monthMarkers = {};
  monthNames.forEach((month, monthIndex) => {
    const firstDay = moment([year, monthIndex, 1]);
    monthMarkers[firstDay.diff(startDate, "weeks")] =
      moment.monthsShort()[monthIndex];
  });

  return (
    <section className="year-pixels-page" aria-labelledby="year-pixels-title">
      <header className="year-pixels-heading">
        <div>
          <span className="heatmap-eyebrow">Your year at a glance</span>
          <h1 id="year-pixels-title">{year} in pixels</h1>
          <p>Each square is a day. Color shows the intensity you logged.</p>
        </div>
        <div className="intensity-legend" aria-label="Intensity legend">
          <span>Less</span>
          {intensityColors.map((color, index) => (
            <span
              key={color}
              className="legend-pixel"
              style={{ backgroundColor: color }}
              title={intensityLabels[index]}
            />
          ))}
          <span>More</span>
        </div>
      </header>

      {loadError ? (
        <p className="heatmap-error" role="alert">{loadError}</p>
      ) : isLoading ? (
        <p className="heatmap-loading" role="status">Loading your year...</p>
      ) : (
        <div className="heatmap-card">
          <div
            className="heatmap-scroll"
            role="img"
            aria-label={`Workout intensity heatmap for ${year}`}
            tabIndex="0"
          >
            <div className="heatmap-layout" style={{ "--week-count": weekCount }}>
              <div className="heatmap-months" aria-hidden="true">
                <span className="heatmap-spacer" />
                {Array.from({ length: weekCount }, (_, weekIndex) => (
                  <span key={weekIndex} className="heatmap-month">
                    {monthMarkers[weekIndex] || ""}
                  </span>
                ))}
              </div>
              <div className="heatmap-body">
                <div className="weekday-labels" aria-hidden="true">
                  <span>Sun</span>
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                </div>
                <div className="heatmap-weeks">
                  {Array.from({ length: weekCount }, (_, weekIndex) => (
                    <div className="heatmap-week" key={weekIndex}>
                      {Array.from({ length: 7 }, (_, weekday) => {
                        const date = startDate
                          .clone()
                          .add(weekIndex * 7 + weekday, "days");
                        const inYear = date.year() === year;
                        const color = inYear
                          ? dailyColors[`${date.month()}-${date.date()}`] ||
                            intensityColors[0]
                          : "transparent";
                        const hasActivity =
                          inYear && color !== intensityColors[0];

                        return (
                          <span
                            key={weekday}
                            className={`heatmap-day ${
                              inYear ? "" : "heatmap-day-outside"
                            } ${hasActivity ? "heatmap-day-active" : ""}`}
                            style={{ backgroundColor: color }}
                            title={
                              inYear
                                ? `${date.format("MMM D")}: ${
                                    color === intensityColors[0]
                                      ? intensityLabels[0]
                                      : intensityLabels[
                                          intensityColors.indexOf(color)
                                        ]
                                  }`
                                : undefined
                            }
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
