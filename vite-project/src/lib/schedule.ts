import a1 from "../data/1.json";
import a2 from "../data/2.json";
import a3 from "../data/3.json";
import {
  convertToTimeFormat,
  findDay,
  generateCombinations,
  getArr,
  getArrTimeArrPos,
  getTotalTime,
} from "./utils";

const data = [...a1.data, ...a2.data, ...a3.data];

const filterd = data
  .filter(
    (item) =>
      item.courseNumber === "6000" ||
      item.courseNumber === "6990" ||
      item.courseNumber === "6907",
  )
  .filter(
    (course) =>
      course.faculty.some((tutor) =>
        tutor.displayName.toLocaleLowerCase().includes("rizwan"),
      ) ||
      course.faculty.some((tutor) =>
        tutor.displayName.toLocaleLowerCase().includes("vasilikos"),
      ) ||
      course.faculty.some((tutor) =>
        tutor.displayName.toLocaleLowerCase().includes("belal"),
      ) ||
      course.faculty.some((tutor) =>
        tutor.displayName.toLocaleLowerCase().includes("divya"),
      ) ||
      course.faculty.some((tutor) =>
        tutor.displayName.toLocaleLowerCase().includes("hamza"),
      ),
  );

const getCourseById = (id: Number) =>
  filterd.find((course) => course.id === id);

const combinations = generateCombinations(filterd);

const schedules = combinations.map((comb) => {
  const schedule = getArr();
  let haveConflict = false;
  comb.forEach((miniSection, index) => {
    if (haveConflict) return;
    const section = getCourseById(miniSection.id);
    if (!section) return;
    schedule.sections.push(miniSection.id);
    section?.meetingsFaculty.map((meeting) => {
      const start = convertToTimeFormat(meeting.meetingTime.beginTime);
      const end = convertToTimeFormat(meeting.meetingTime.endTime);
      const filledArr = getArrTimeArrPos(start, end, section.id);
      const day = findDay(meeting.meetingTime);
      if (!day) return;
      filledArr.forEach((val, idx) => {
        console.log(val);
        if (val !== 0 && schedule[day][idx] !== 0) {
          haveConflict = true;
        }
        schedule[day][idx] = schedule[day][idx] || val;
      });
    });
  });
  if (haveConflict) return null;
  return schedule;
});
export const getSectionById = (id: Number) =>
  filterd.find((course) => course.id === id);
export const validSchedules = schedules.filter((schedule) => schedule !== null);
console.log("Total schedules:", schedules.length);
console.log("Valid schedules:", validSchedules.length);
// // just prints
// filterd.forEach((course) => {
//   const tutors = course.faculty.map((tutor) => tutor.displayName).join(" | ");
//   console.log(`EN${course.courseNumber} - ${course.courseTitle} [${tutors}]`);
//   course.meetingsFaculty.forEach((meeting) => {
//     const day = findDay(meeting.meetingTime);
//     const startTime = convertToTimeFormat(meeting.meetingTime.beginTime);
//     const endTime = convertToTimeFormat(meeting.meetingTime.endTime);
//     console.log(
//       `  ${day} - ${startTime} to ${endTime} -> ${getTotalTime(startTime, endTime)} minutes`,
//     );
//   });
// });
//
