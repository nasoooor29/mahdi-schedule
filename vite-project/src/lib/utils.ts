// will get a time in "HH:MM AM/PM" format twice, then take the difference between the two times
export function getTotalTime(startTime: string, endTime: string): number {
  const a1 = `1970-01-01 ${startTime}`;
  const a2 = `1970-01-01 ${endTime}`;
  const start = new Date(a1);
  const end = new Date(a2);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    throw new Error("Invalid time format");
  }

  let totalMinutes = (end.getTime() - start.getTime()) / (1000 * 60);

  if (totalMinutes < 0) {
    totalMinutes += 24 * 60; // Adjust for overnight time
  }

  return totalMinutes;
}

export function convertToTimeFormat(time: string) {
  if (time.length !== 4) {
    throw new Error("Time must be in HHMM format");
  }

  const hours = parseInt(time.slice(0, 2), 10);
  const minutes = parseInt(time.slice(2, 4), 10);

  if (
    isNaN(hours) ||
    isNaN(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    throw new Error("Invalid time format");
  }

  const formattedHours = hours % 12 || 12; // Convert to 12-hour format
  const ampm = hours < 12 ? "AM" : "PM";

  return `${formattedHours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")} ${ampm}`;
}
export const findDay = (obj: {
  sunday: boolean;
  monday: boolean;
  tuesday: boolean;
  wednesday: boolean;
  thursday: boolean;
}): Weekday | undefined => {
  if (obj.sunday) return "sunday";
  if (obj.monday) return "monday";
  if (obj.tuesday) return "tuesday";
  if (obj.wednesday) return "wednesday";
  if (obj.thursday) return "thursday";
};

type CourseSection = {
  id: Number;
  courseNumber: string;
  sequenceNumber: string;
};
// helper: group by courseNumber
function groupByCourse(arr: CourseSection[]) {
  return arr.reduce<Record<string, CourseSection[]>>((acc, item) => {
    if (!acc[item.courseNumber]) acc[item.courseNumber] = [];
    acc[item.courseNumber].push(item);
    return acc;
  }, {});
}

// helper: cartesian product
function cartesian<T>(arrays: T[][]): T[][] {
  return arrays.reduce<T[][]>(
    (acc, curr) => acc.flatMap((combo) => curr.map((item) => [...combo, item])),
    [[]],
  );
}

export function generateCombinations(arr: CourseSection[]): CourseSection[][] {
  const grouped = Object.values(groupByCourse(arr));
  return cartesian(grouped);
}

import w from "./data/1.json";
import type { Weekday } from "./types";
export const getArr = () => {
  const arr: Array<Number> = [];
  return {
    sections: arr,
    sunday: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    monday: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    tuesday: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    wednesday: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    thursday: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    friday: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    saturday: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  };
};

export const getArrTimeArrPos = (startTime: string, endTime: string) => {
  const START_HOUR = 8; // index 0 = 8:00
  const END_HOUR = 20; // last index = 20:00 (exclusive)

  const parseTime = (timeStr: string) => {
    const [time, modifier] = timeStr.split(" ");
    let [hours, minutes] = time.split(":").map(Number);

    if (modifier === "PM" && hours !== 12) {
      hours += 12;
    }
    if (modifier === "AM" && hours === 12) {
      hours = 0;
    }

    return hours * 60 + minutes; // total minutes from 00:00
  };

  const startMinutes = parseTime(startTime);
  const endMinutes = parseTime(endTime);

  const arr: Number[] = Array(END_HOUR - START_HOUR + 1).fill(0);

  for (let hour = START_HOUR; hour <= END_HOUR; hour++) {
    const hourStart = hour * 60;
    const hourEnd = hourStart + 60;

    const overlapStart = Math.max(startMinutes, hourStart);
    const overlapEnd = Math.min(endMinutes, hourEnd);

    if (overlapEnd > overlapStart) {
      const duration = overlapEnd - overlapStart;
      if (duration >= 30) {
        arr[hour - START_HOUR] = 1;
      }
    }
  }

  return arr;
};
