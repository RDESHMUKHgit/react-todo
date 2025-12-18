import React from 'react';

const TodoKey = 'myToDo';

export const getLocalStorageData = () => {
  try {
    const rawTodo = localStorage.getItem(TodoKey);
    return rawTodo ? JSON.parse(rawTodo) : [];
  } catch {
    return [];
  }
};

export const setLocalStorageData = (tasks) => {
  localStorage.setItem(TodoKey, JSON.stringify(tasks));
};
