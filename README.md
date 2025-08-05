# To-Do List Application

This is a simple To-Do List application built with React and TypeScript. It allows users to view a list of tasks, each with a title and completion status.

## Project Structure

```
todo-list-app
├── public
│   └── index.html          # Main HTML file
├── src
│   ├── components          # Contains React components
│   │   ├── TodoItem.tsx    # Component for a single to-do item
│   │   └── TodoList.tsx    # Component for the list of to-do items
│   ├── data                # Sample data for the application
│   │   └── sample-todos.json # JSON file with sample to-do items
│   ├── App.tsx             # Main application component
│   ├── index.tsx           # Entry point for the React application
│   └── types               # TypeScript interfaces
│       └── index.ts        # Interfaces for to-do items
├── package.json            # npm configuration file
├── tsconfig.json           # TypeScript configuration file
└── README.md               # Project documentation
```

## Getting Started

To get started with the application, follow these steps:

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd todo-list-app
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run the application**:
   ```
   npm start
   ```

4. **Open your browser**:
   Navigate to `http://localhost:3000` to view the application.

## Features

- View a list of to-do items.
- Each item displays its title and whether it is completed.

## Technologies Used

- React
- TypeScript
- JSON for sample data

## License

This project is licensed under the MIT License.