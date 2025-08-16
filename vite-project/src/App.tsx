import { useState } from "react";
import { getSectionById, validSchedules } from "./lib/schedule";

function App() {
  const [count, setCount] = useState(0);
  const [schedule, setSchedule] = useState(validSchedules[0]);
  const things = schedule.sections
    .map(
      (id) =>
        `${getSectionById(id)?.courseNumber} ${getSectionById(id)?.sequenceNumber}`,
    )
    .join(", ");

  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];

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

  // Update schedule when count changes
  function handlePrev() {
    setCount((prev) => {
      const newCount = prev > 0 ? prev - 1 : validSchedules.length - 1;
      setSchedule(validSchedules[newCount]);
      return newCount;
    });
  }
  function handleNext() {
    setCount((prev) => {
      const newCount = prev < validSchedules.length - 1 ? prev + 1 : 0;
      setSchedule(validSchedules[newCount]);
      return newCount;
    });
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-indigo-100 font-sans">
      <div className="mb-6 flex w-full max-w-4xl items-center justify-between px-4">
        <button
          onClick={handlePrev}
          className="rounded bg-indigo-500 px-4 py-2 text-white hover:bg-indigo-600"
        >
          Previous
        </button>
        <span className="text-lg font-semibold text-indigo-700">
          Schedule {count + 1} of {validSchedules.length}
        </span>
        <button
          onClick={handleNext}
          className="rounded bg-indigo-500 px-4 py-2 text-white hover:bg-indigo-600"
        >
          Next
        </button>
      </div>
      <div className="flex space-y-6">
        {schedule.sections.map((sec) => {
          const section = getSectionById(sec);

          return (
            <div
              key={section?.id}
              className="h-28 rounded-lg border border-gray-200 bg-white p-6 shadow-md"
            >
              <p className="mb-2 text-lg font-semibold text-gray-800">
                {section?.courseTitle}
              </p>
              <div className="flex flex-wrap gap-2">
                {section?.faculty.map((c) => (
                  <span
                    key={c.displayName}
                    className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800"
                  >
                    {c.displayName}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <h1 className="mb-6 text-3xl font-bold text-indigo-500">
        Weekly Schedule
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
                className={`${i % 2 === 0 ? "bg-slate-100" : "bg-indigo-100"} border-r border-indigo-100 px-3 py-2 text-center font-medium text-indigo-500`}
              >
                {formatHour(hour)}
              </td>
              {days.map((day, j) => (
                <td
                  key={j}
                  className={`${i % 2 === 0 ? "bg-slate-50" : "bg-white"} ${j === days.length - 1 ? "" : "border-indigo-100"} ${i === hours.length - 1 ? "" : "border-b border-indigo-100"} border-r px-3 py-2 text-center text-lg text-indigo-500`}
                >
                  {
                    getSectionById(schedule[day.toLocaleLowerCase()][i])
                      ?.courseTitle
                  }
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
