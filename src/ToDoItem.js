import React from 'react';
import './TodoItem.css';

const TodoItem = ({ task, index, toggleTask, deleteTask }) => {
  return (
    <li className="todo-item">
      <span
        onClick={() => toggleTask(index)}
        className={task.completed ? 'completed' : ''}
      >
        {task.text}
      </span>
      <button className="delete-btn" onClick={() => deleteTask(index)}>❌</button>
    </li>
  );
};

export default TodoItem;
