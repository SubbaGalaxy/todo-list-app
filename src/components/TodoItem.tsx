// import React from 'react';

// interface TodoItemProps {
//     id: number;
//     title: string;
//     completed: boolean;
// }

// const TodoItem: React.FC<TodoItemProps> = ({ id, title, completed }) => {
//     return (
//         <div>
//             <h3 style={{ textDecoration: completed ? 'line-through' : 'none' }}>{title}</h3>
//             <p>{completed ? 'Completed' : 'Not Completed'}</p>
//         </div>
//     );
// };

// export default TodoItem;

import React from 'react';
import { Todo } from '../types';

type TodoItemProps = {
  todo: Todo;
};

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => (
  <div>
    <input type="checkbox" checked={todo.completed} readOnly />
    <span>{todo.title}</span>
  </div>
);

export default TodoItem;