/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import TodoList from './TodoList';
import DateTime from './DateTime';
import Swal from 'sweetalert2';
import {
  getLocalStorageData,
  setLocalStorageData,
} from './LocalStorageConnection';

const Todo = () => {
  const [inputValue, setInputValue] = useState('');
  const [tasks, setTasks] = useState(() => getLocalStorageData());

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const value = inputValue.trim();
    if (!value) return;

    // prevent duplicates
    if (tasks.some((task) => task.text === value)) {
      return Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'warning',
        title: 'Task already exists!',
        showConfirmButton: false,
        timer: 1500,
      });
    }

    setTasks((prev) => [
      {
        id: Date.now(),
        text: value,
        completed: false,
        createdAt: new Date().toISOString(), // store exact creation time
      },
      ...prev,
    ]);

    setInputValue('');

    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: 'Task Added!',
      showConfirmButton: false,
      timer: 1500,
    });
  };

  //TODO: Adding data to localStorage

  useEffect(() => {
    setLocalStorageData(tasks);
  }, [tasks]);

  const handleClearAll = () => {
    Swal.fire({
      title: 'Clear all tasks?',
      text: 'This action cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, clear all',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
      focusCancel: true,
      confirmButtonColor: '#dc2626', // red-600
      cancelButtonColor: '#64748b', // slate-500
    }).then((result) => {
      if (result.isConfirmed) {
        setTasks([]);

        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'success',
          title: 'All tasks cleared!',
          showConfirmButton: false,
          timer: 1500,
        });
      } else {
        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'info',
          title: 'Mission Aborted!',
          showConfirmButton: false,
          timer: 1500,
        });
      }
    });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-900 px-6">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 space-y-6">
        <h1 className="text-2xl font-semibold text-center text-slate-800 dark:text-slate-100">
          📝 Todo List
        </h1>

        <DateTime />

        {/* Input */}
        <form className="flex" onSubmit={handleFormSubmit}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-white 
            rounded-l-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="px-5 py-2 bg-indigo-600 text-white rounded-r-xl
  hover:bg-indigo-700 active:scale-95 transition
  disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Add
          </button>
        </form>

        {/* Tasks */}
        <div className="space-y-3">
          {tasks.map((task) => (
            <TodoList
              key={task.id}
              task={task}
              tasks={tasks}
              setTasks={setTasks}
            />
          ))}
        </div>

        {/* Clear All */}
        {tasks.length > 0 && (
          <div className="flex justify-center pt-2">
            <button
              onClick={handleClearAll}
              className="px-5 py-2 text-sm font-medium text-red-600 border border-red-300 rounded-xl
              hover:bg-red-600 hover:text-white transition active:scale-95 cursor-pointer"
            >
              Clear All Tasks
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Todo;
