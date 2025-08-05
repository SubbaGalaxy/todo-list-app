// import React, { useState } from 'react';
// import todosData from '../data/sample-todos.json';
// import { Todo } from '../types';

// const TodoList: React.FC = () => {
//   const [todos, setTodos] = useState<Todo[]>(todosData);

//   const handleToggle = (id: number) => {
//     setTodos(todos =>
//       todos.map(todo =>
//         todo.id === id ? { ...todo, completed: !todo.completed } : todo
//       )
//     );
//   };

//   const completed = todos.filter(todo => todo.completed);
//   const active = todos.filter(todo => !todo.completed);

//   return (
//     <div>
//       <h2>To-Do List</h2>
//       {active.map(todo => (
//         <div key={todo.id}>
//           <input
//             type="checkbox"
//             checked={todo.completed}
//             onChange={() => handleToggle(todo.id)}
//           />
//           <span>{todo.title}</span>
//         </div>
//       ))}

//       <h3>Completed Tasks</h3>
//       {completed.length === 0 && <div>No completed tasks.</div>}
//       {completed.map(todo => (
//         <div key={todo.id}>
//           <input
//             type="checkbox"
//             checked={todo.completed}
//             onChange={() => handleToggle(todo.id)}
//           />
//           <span style={{ textDecoration: 'line-through' }}>{todo.title}</span>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default TodoList;

// import React, { useEffect, useState } from 'react';
// import TodoItem from './TodoItem';
// import { Todo } from '../types';

// const TodoList: React.FC = () => {
//   const [todos, setTodos] = useState<Todo[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch('http://localhost:5000/todos')
//       .then((res) => res.json())
//       .then((data) => {
//         setTodos(data);
//         setLoading(false);
//       })
//       .catch(() => setLoading(false));
//   }, []);

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div>
//       {todos.map((todo) => (
//         <TodoItem key={todo.id} todo={todo} />
//       ))}
//     </div>
//   );
// };

// export default TodoList;


// import React, { useEffect, useState } from 'react';
// import TodoItem from './TodoItem';
// import { Todo } from '../types';

// const TodoList: React.FC = () => {
//   const [todos, setTodos] = useState<Todo[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     fetch('http://localhost:5000/todos')
//       .then((res) => {
//         if (!res.ok) throw new Error('Network response was not ok');
//         return res.json();
//       })
//       .then((data) => {
//         setTodos(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         setError(err.message);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <div>Loading...</div>;
//   if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

//   return (
//     <div>
//       {todos.length === 0 && <div>No todos found.</div>}
//       {todos.map((todo) => (
//         <TodoItem key={todo.id} todo={todo} />
//       ))}
//     </div>
//   );
// };

// export default TodoList;

import React, { useEffect, useState } from 'react';
import TodoItem from './TodoItem';
import { Todo } from '../types';

const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:5000/todos')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => {
        setTodos(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleToggle = (id: number) => {
    setTodos(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

  const active = todos.filter(todo => !todo.completed);
  const completed = todos.filter(todo => todo.completed);

  return (
    <div>
      <h2>To-Do List</h2>
      {active.length === 0 && <div>No active tasks.</div>}
      {active.map(todo => (
        <div key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => handleToggle(todo.id)}
          />
          <span>{todo.title}</span>
        </div>
      ))}

      <h3>Completed Tasks</h3>
      {completed.length === 0 && <div>No completed tasks.</div>}
      {completed.map(todo => (
        <div key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => handleToggle(todo.id)}
          />
          <span style={{ textDecoration: 'line-through' }}>{todo.title}</span>
        </div>
      ))}
    </div>
  );
};

export default TodoList;