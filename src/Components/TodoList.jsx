/* eslint-disable no-unused-vars */
import React, { useEffect } from 'react';
import { IoTrashBin } from 'react-icons/io5';
import { FaCheckCircle } from 'react-icons/fa';
import Swal from 'sweetalert2';
import TaskTime from './TaskDateTime';

// Amazing title using tippy
import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';
import 'tippy.js/animations/scale.css';
import 'tippy.js/themes/light-border.css';

const TodoList = ({ task, tasks, setTasks }) => {
  //tippy

  useEffect(() => {
    tippy('[data-tippy]', {
      animation: 'scale',
      theme: 'light-border',
      delay: [200, 200],
      arrow: true,
      placement: 'top',
    });
  }, []);

  const handleDelete = () => {
    setTasks(tasks.filter((curElem) => curElem.id !== task.id));

    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: 'Task Deleted!',
      showConfirmButton: false,
      timer: 1500,
    });
  };

  const handleMarkAsComplete = () => {
    const updatedTasks = tasks.map((prev) =>
      prev.id === task.id ? { ...prev, completed: !prev.completed } : prev
    );
    setTasks(updatedTasks);
  };

  return (
    <div
      onClick={handleMarkAsComplete}
      title="Mark As Complete"
      className={`flex items-center justify-between hover:scale-101 hover:border-y-fuchsia-300 gap-3 px-4 py-3 rounded-xl border transition-all cursor-pointer
        ${
          task.completed
            ? 'bg-green-50 dark:bg-green-900/20 border-green-300'
            : 'bg-slate-100 dark:bg-slate-700 hover:shadow-md'
        }`}
    >
      {/* Text */}
      <span
        className={`flex-1 text-sm sm:text-base transition-all
          ${
            task.completed
              ? 'line-through text-slate-400'
              : 'text-slate-800 dark:text-slate-100'
          }`}
      >
        {task.text}
      </span>

      {/* Actions */}
      {/* <div className="flex items-center gap-3">
        <TaskTime />

        <button
          onClick={handleMarkAsComplete}
          title="Mark as done"
          className={`transition-all active:scale-90 cursor-pointer
            ${
              task.completed
                ? 'text-green-600'
                : 'text-slate-400 hover:text-green-600 hover:scale-110'
            }`}
        >
          <FaCheckCircle size={18} />
        </button>

        <button
          onClick={handleDelete}
          title="Delete task"
          className="text-red-500 hover:text-red-600 hover:scale-110 active:scale-90 cursor-pointer transition"
        >
          <IoTrashBin size={18} />
        </button>
      </div> */}
      <div className="flex items-center gap-3">
        <TaskTime createdAt={task.createdAt} />

        {/* Mark as complete */}
        <button
          // onClick={handleMarkAsComplete}
          onClick={(e) => {
            e.stopPropagation();
            handleMarkAsComplete();
          }}
          data-tippy
          data-tippy-content={
            task.completed
              ? '✅ Task already completed'
              : '✔ Mark this task as completed'
          }
          className={`transition-all active:scale-90 cursor-pointer
      ${
        task.completed
          ? 'text-green-600'
          : 'text-slate-400 hover:text-green-600 hover:scale-110'
      }`}
        >
          <FaCheckCircle size={18} />
        </button>

        {/* Delete task */}
        <button
          // onClick={handleDelete}
          onClick={(e) => {
            e.stopPropagation();
            handleDelete();
          }}
          data-tippy
          data-tippy-theme="dark"
          data-tippy-content="🗑 Permanently delete this task"
          className="text-red-500 hover:text-red-600 hover:scale-110 active:scale-90 cursor-pointer transition"
        >
          <IoTrashBin size={18} />
        </button>
      </div>
    </div>
  );
};

export default TodoList;
