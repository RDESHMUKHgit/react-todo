/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';

const TaskTime = () => {
  const now = new Date();

  const formattedDate = now.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const formattedTime = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="flex justify-center gap-2 items-center text-sm">
      <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 text-xs font-semibold tracking-wide">
        {formattedDate}
        {' | '}
        {formattedTime}
      </span>
    </div>
  );
};

export default TaskTime;
