import { useState } from "react";
import { getSectionById, validSchedules } from "./lib/schedule";

function App() {
  const [count, setCount] = useState(0);
  const [schedule, setSchedule] = useState(validSchedules[count]);
  // const sec = getSectionById(schedule.sections[0]);
  // table from sun to thu
  // from 8:00 AM to 8:00 PM

  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const startHour = 8;
  const endHour = 20;
  const hours = Array.from(
    { length: endHour - startHour + 1 },
    (_, i) => startHour + i,
  );

  // Helper to format hour in 12-hour AM/PM format
  function formatHour(hour: number) {
    const period = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 === 0 ? 12 : hour % 12;
    return `${hour12}:00 ${period}`;
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-indigo-100 font-sans">
      <button
        onClick={() => {
          setCount((prev) => (prev > 0 ? prev - 1 : validSchedules.length - 1));
          setSchedule(validSchedules[count]);
        }}
        className="rounded bg-indigo-500 px-4 py-2 text-white hover:bg-indigo-600"
      >
        Previous
      </button>
      <span className="text-lg font-semibold text-indigo-700">
        Schedule {count + 1} of {validSchedules.length}
      </span>
      <button
        onClick={() => {
          setCount((prev) => (prev < validSchedules.length - 1 ? prev + 1 : 0));
          setSchedule(validSchedules[count]);
        }}
        className="rounded bg-indigo-500 px-4 py-2 text-white hover:bg-indigo-600"
      >
        Next
      </button>
      <h1 className="mb-6 text-3xl font-bold text-indigo-500">
        Weekly Schedule
        {JSON.stringify(schedule.sections)}
      </h1>
      <table className="min-w-[700px] border-separate border-spacing-0 overflow-hidden rounded-xl bg-white shadow-lg">
        <thead>
          <tr>
            <th className="border-r border-indigo-100 bg-indigo-500 px-4 py-3 text-center font-semibold tracking-wider text-white">
              Time
            </th>
            {days.map((day) => (
              <th
                key={day}
                className="border-r border-indigo-100 bg-indigo-500 px-4 py-3 text-center font-semibold tracking-wider text-white"
              >
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {hours.map((hour, i) => (
            <tr key={i}>
              <td
                className={`$${i % 2 === 0 ? "bg-slate-100" : "bg-indigo-100"} border-r border-indigo-100 px-3 py-2 text-center font-medium text-indigo-500`}
              >
                {formatHour(hour)}
              </td>
              {days.map((_, j) => (
                <td
                  key={j}
                  className={`$${i % 2 === 0 ? "bg-slate-50" : "bg-white"} ${j === 6 ? "" : "border-indigo-100"} ${i === hours.length - 1 ? "" : "border-b border-indigo-100"} border-r px-3 py-2 text-center text-lg text-indigo-500`}
                >
                  {Math.random() > 0.5 ? (
                    <span className="inline-block h-6 w-6 rounded-full bg-indigo-500 text-base leading-6 font-bold text-white shadow-md">
                      X
                    </span>
                  ) : null}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
