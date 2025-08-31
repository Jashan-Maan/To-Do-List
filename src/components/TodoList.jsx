import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import SearchTodo from "./SearchTodo";
import AddTodo from "./AddTodo";
import ShowTodos from "./ShowTodos";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [input, setInput] = useState("");

  let handleSearch = (e) => {
    setSearch(e.target.value);
  };
  let handleInput = (e) => {
    setInput(e.target.value);
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    setTodos([
      ...todos,
      {
        id: uuidv4(),
        task: input,
        markAsDone: false,
      },
    ]);
    setInput("");
    console.log(todos);
  };
  let handleRemove = (id) => {
    setTodos((todos) => todos.filter((todo) => todo.id !== id));
  };
  let handleDoneTask = (id) => {
    setTodos((todos) =>
      todos.map((todo) => {
        return todo.id === id
          ? { ...todo, markAsDone: !todo.markAsDone }
          : todo;
      })
    );
  };

  const searchedTodos = todos.filter((todo) =>
    todo.task.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-sm:w-11/12  w-1/3 h-11/12 min-w-sm min-h-5/6 bg-linear-150 from-neutral-300 to-slate-200 gap-8  shadow-md px-10 py-8 flex flex-col justify-start items-center shadow-gray-500 rounded-2xl ">
      <h1 className="text-6xl font-semibold">TO DO</h1>
      <SearchTodo search={search} handleSearch={handleSearch} />
      <ShowTodos
        handleDoneTask={handleDoneTask}
        handleRemove={handleRemove}
        searchedTodos={searchedTodos}
      />
      <AddTodo
        input={input}
        handleInput={handleInput}
        handleSubmit={handleSubmit}
      />
    </div>
  );
};

export default TodoList;
