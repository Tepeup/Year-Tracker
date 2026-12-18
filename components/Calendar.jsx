import React, { useState, useEffect, useMemo } from "react";
import calendar from "calendar-js";
import moment from "moment";
import firebase from "firebase/app";
import "firebase/firestore";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { makeStyles } from "@material-ui/core/styles";
import Backdrop from "@material-ui/core/Backdrop";
import Fade from "@material-ui/core/Fade";
import WorkoutModal from "../components/WorkoutModal";
import Dialog from "@material-ui/core/Dialog";

const useStyles = makeStyles((theme) => ({
  modal: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
}));

export default function Calendar(props) {
  const todaysMonth = moment().month();
  const todaysDate = moment().date();
  const todaysYear = moment().year();
  const selectedYear = props.year || todaysYear;
  const monthStringName = moment().month(props.month).format("MMMM");
  const arrayToObjectArray = useMemo(
    () =>
      calendar()
        .of(selectedYear, props.month)
        .calendar.map((week) =>
          week.map((date) => ({
            date,
            month: props.month,
            colorCode: "#556171",
          }))
        ),
    [selectedYear, props.month]
  );

  const classes = useStyles();
  const [calendarData, setCalendarData] = useState(arrayToObjectArray);
  const [open, setOpen] = useState({
    state: false,
    month: null,
    day: null,
    year: null,
    week: null,
    weekDay: null,
  });

  const handleOpen = (month, day, year, week, weekDay) => {
    if (
      day > 0 &&
      moment([year, props.month, day]).isSameOrBefore(moment(), "day")
    ) {
      setOpen({
        state: true,
        month,
        day,
        year,
        week,
        weekDay,
      });
    }
  };

  const handleClose = () => {
    setOpen({ ...open, state: false, month: null, day: null, year: null });
  };

  const reducer = (accumulator, currentValue) => accumulator + currentValue;
  const attempt = calendarData
    .map((x) =>
      x.map(
        (e) => {
          switch (e.colorCode) {
            case "#556171" || "rgb(85, 97, 113)":
              return 0;
              break;
            case "#ede900" || "rgb(237, 233, 0)":
              return 1;
              break;
            case "#ff8606" || "rgb(255, 134, 6)":
              return 2;
              break;
            case "#e83b36" || "rgb(232, 59, 54)":
              return 3;
              break;
            case "#600538" || "rgb(96, 5, 56)":
              return 5;
              break;
            default:
              return 0;
          }
        }
        // e.colorCode == "#556171" || e.colorCode == "rgb(85, 97, 113)" ? 0 : 1
      )
    )
    .map((x) => x.reduce(reducer))
    .reduce(reducer);

  useEffect(() => {
    let isMounted = true;
    setCalendarData(arrayToObjectArray);

    const firestore = firebase.firestore();
    firestore
      .collection("Charts")
      .doc(`${props.user.id}`)
      .collection(`${selectedYear}`)
      .doc(`${monthStringName}`)
      .get()
      .then((snapshot) => {
        if (!isMounted) return;
        if (snapshot.exists) {
          setCalendarData(JSON.parse(snapshot.data().chartData));
        }
      })
      .catch((error) => {
        console.error("Error loading calendar data", error);
      });

    return () => {
      isMounted = false;
    };
  }, [props.user.id, selectedYear, monthStringName, arrayToObjectArray]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!props.mini && selectedYear === todaysYear && props.month === todaysMonth) {
        const monthElement = document.getElementById(monthStringName);
        if (monthElement) {
          window.scrollTo({
            top: monthElement.offsetTop - 92,
            behavior: "smooth",
          });
        }
      }
    }, 300);
    return () => clearTimeout(timeout);
  }, [props.mini, props.month, selectedYear, todaysYear, todaysMonth, monthStringName]);

  let handleModalSubmit = async (day, week, color, workout, notes) => {
    let copyGrid = [...calendarData];

    let mutatedOject = copyGrid[week][day];

    copyGrid[week][day] = {
      ...mutatedOject,
      colorCode: color,
      workout: workout,
      notes: notes,
    };
    setOpen({ ...open, state: false, month: null, day: null, year: null });

    await firebase
      .firestore()
      .collection("Charts")
      .doc(`${props.user.id}`)
      .collection(`${selectedYear}`)
      .doc(`${monthStringName}`)
      .set({ chartData: `${JSON.stringify(copyGrid)}` })
      .catch((error) => {
        alert(`Error`, error);
      });

    setCalendarData(copyGrid);
  };

  return (
    <div
      className={`cal-month-container ${
        props.mini && "cal-month-container-mini"
      }`}
      id={`${monthStringName}`}
    >
      <div>
        <Dialog
          fullScreen
          aria-labelledby="transition-modal-title"
          aria-describedby="transition-modal-description"
          className={classes.modal}
          open={open.state}
          onClose={handleClose}
          overflow="scroll"
          closeAfterTransition
          BackdropComponent={Backdrop}
          BackdropProps={{
            timeout: 500,
          }}
        >
          <Fade in={open.state}>
            <div>
              {open.state && (
                <WorkoutModal
                  close={handleClose}
                  month={open.month}
                  day={open.day}
                  year={open.year}
                  week={open.week}
                  weekDay={open.weekDay}
                  submit={handleModalSubmit}
                  calendar={calendarData}
                />
              )}
            </div>
          </Fade>
        </Dialog>
      </div>
      <span className={`month-title ${props.mini && "month-title-mini"}`}>
        <span>{`${monthStringName}`}</span>
        <span className="month-stars" aria-label="Monthly progress">
          {attempt > 35 ? (
            <>
              <FontAwesomeIcon id={"diamond"} icon={faStar} title={`Diamond`} />
              <FontAwesomeIcon id={"diamond"} icon={faStar} title={`Diamond`} />
              <FontAwesomeIcon id={"diamond"} icon={faStar} title={`Diamond`} />
            </>
          ) : (
            <>
              <FontAwesomeIcon
                id={attempt >= 5 ? "complete" : "incomplete"}
                icon={faStar}
                title={`One Star 5 points`}
              />
              <FontAwesomeIcon
                id={attempt >= 15 ? "complete" : "incomplete"}
                icon={faStar}
                title={`Two Star 15 points`}
              />
              <FontAwesomeIcon
                id={attempt >= 25 ? "complete" : "incomplete"}
                icon={faStar}
                title={`Three Star 25 points`}
              />
            </>
          )}
        </span>
      </span>
      <div
        className={`cal-month ${props.mini && "cal-month-mini"}`}
        data-index={props.num}
      >
        {calendarData &&
          calendarData.map((week, weekIndex) => (
            <div
              key={weekIndex}
              data-index={weekIndex}
              className={`cal-week ${props.mini && "cal-week-mini"}`}
            >
              {week.map((day, dayIndex) => (
                <div
                  key={dayIndex}
                  data-index={dayIndex}
                  id={day.date}
                  className={`cal-day ${day.date == 0 ? "hidden" : ""} ${
                    selectedYear === todaysYear &&
                    day.date === todaysDate &&
                    props.month === todaysMonth
                      ? "active"
                      : ""
                  } ${props.mini && "cal-day-mini"}`}
                  style={{ backgroundColor: day.colorCode }}
                  onClick={() =>
                    handleOpen(
                      monthStringName,
                      day.date,
                      selectedYear,
                      weekIndex,
                      dayIndex
                    )
                  }
                >
                  {day.date}
                </div>
              ))}
            </div>
          ))}
      </div>
    </div>
  );
}
