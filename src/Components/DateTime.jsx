/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';

const DateTime = () => {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();

      const formattedDate = now.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });

      const formattedTime = now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      });

      setDate(formattedDate);
      setTime(formattedTime);
    };

    // Better apprach to avoid memory leaks
    updateDateTime(); // initial run
    const interval = setInterval(updateDateTime, 1000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div className="flex justify-center gap-2 items-center text-sm">
      <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 text-xs font-semibold tracking-wide">
        {date}
      </span>

      <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 text-xs font-semibold tracking-wide">
        {time}
      </span>
    </div>
  );
};

export default DateTime;
