"use client";
import { useEffect, useState } from "react";
import { FaPencilAlt, FaPlusCircle, FaTimesCircle, FaTrash } from "react-icons/fa";
import * as client from "./client";

type Todo = {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  editing?: boolean;
};
export default function WorkingWithRemoteArraysAsync() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fetchTodos = async () => {
    setTodos(await client.fetchTodos());
  };
  const removeTodo = async (todo: Todo) => {
    setTodos(await client.removeTodo(todo));
  };
  const createNewTodo = async () => {
    setTodos(await client.createNewTodo());
  };
  const postNewTodo = async () => {
    const newTodo = await client.postNewTodo({
      title: "New Posted Todo",
      completed: false,
    });
    setTodos([...todos, newTodo]);
  };
  const deleteTodo = async (todo: Todo) => {
    try {
      await client.deleteTodo(todo);
      setTodos(todos.filter((t) => t.id !== todo.id));
    } catch (error) {
      const e = error as { response?: { data?: { message?: string } } };
      setErrorMessage(e.response?.data?.message ?? "Unable to delete Todo");
    }
  };
  const editTodo = (todo: Todo) => {
    setTodos(
      todos.map((t) => (t.id === todo.id ? { ...todo, editing: true } : t))
    );
  };
  const updateTodo = async (todo: Todo) => {
    await client.updateTodo(todo);
    setTodos(todos.map((t) => (t.id === todo.id ? todo : t)));
  };
  useEffect(() => {
    fetchTodos();
  }, []);
  return (
    <div id="wd-working-with-remote-arrays-async">
      <h3>
        Working With Remote Arrays Asynchronously{" "}
        <FaPlusCircle
          onClick={createNewTodo}
          id="wd-create-todo-async"
          className="inline cursor-pointer text-green-600"
        />{" "}
        <FaPlusCircle
          onClick={postNewTodo}
          id="wd-post-todo"
          className="inline cursor-pointer text-blue-600"
        />
      </h3>
      {errorMessage && (
        <p
          id="wd-todo-error-message"
          className="rounded bg-red-100 px-3 py-2 text-red-800"
        >
          {errorMessage}
        </p>
      )}
      <ul id="wd-todo-list-async">
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={(e) =>
                updateTodo({ ...todo, completed: e.target.checked })
              }
            />{" "}
            {todo.editing ? (
              <input
                value={todo.title}
                onChange={(e) =>
                  setTodos(
                    todos.map((t) =>
                      t.id === todo.id ? { ...todo, title: e.target.value } : t
                    )
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    updateTodo({ ...todo, editing: false });
                  }
                }}
              />
            ) : (
              <span className={todo.completed ? "line-through" : ""}>
                {todo.title}
              </span>
            )}{" "}
            <FaPencilAlt
              onClick={() => editTodo(todo)}
              id={`wd-edit-todo-async-${todo.id}`}
              className="inline cursor-pointer text-blue-600"
            />{" "}
            <FaTrash
              onClick={() => removeTodo(todo)}
              id={`wd-remove-todo-async-${todo.id}`}
              className="inline cursor-pointer text-red-600"
            />{" "}
            <FaTimesCircle
              onClick={() => deleteTodo(todo)}
              id={`wd-delete-todo-async-${todo.id}`}
              className="inline cursor-pointer text-red-600"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
