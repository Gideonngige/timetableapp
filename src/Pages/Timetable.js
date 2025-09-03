import React, { useState } from "react";

function Timetable() {
  const [timetable, setTimetable] = useState(null);

  const fetchTimetable = async () => {
    const response = await fetch("http://127.0.0.1:8000/generate/");
    const data = await response.json();
    setTimetable(data);
  };

  return (
    <div className="p-4">
      <button
        onClick={fetchTimetable}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Generate Timetable
      </button>

      {timetable && (
        <div className="mt-4">
          {Object.keys(timetable).map((cls) => (
            <div key={cls} className="mb-6">
              <h2 className="text-xl font-bold">{cls}</h2>
              {Object.keys(timetable[cls]).map((day) => (
                <div key={day} className="mt-2">
                  <h3 className="font-semibold">{day}</h3>
                  <table className="w-full border-collapse border border-gray-400">
                    <thead>
                      <tr className="bg-gray-200">
                        <th className="border border-gray-400 px-2">Time</th>
                        <th className="border border-gray-400 px-2">Subject</th>
                        <th className="border border-gray-400 px-2">Teacher</th>
                      </tr>
                    </thead>
                    <tbody>
                      {timetable[cls][day].map((entry, index) => (
                        <tr key={index}>
                          <td className="border border-gray-400 px-2">{entry.time}</td>
                          <td className="border border-gray-400 px-2">{entry.subject}</td>
                          <td className="border border-gray-400 px-2">{entry.teacher}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Timetable;
