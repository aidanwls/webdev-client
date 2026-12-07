"use client";
import { useEffect, useState } from "react";
import { FaCheck, FaPencilAlt, FaTrash } from "react-icons/fa";
import * as client from "./client";

type EditableTodo = client.Todo & { editing?: boolean };

export default function Lab6Todos() {
  const [todos, setTodos] = useState<EditableTodo[]>([]);
  const [title, setTitle] = useState("");
  const [selected, setSelected] = useState<client.Todo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const run = async (action: () => Promise<void>) => {
    try {
      await action();
      setError(null);
    } catch {
      setError("Request failed. Is webdev-server running and connected?");
    }
  };
  const findAll = () => run(async () => setTodos(await client.findAllTodos()));
  const findCompleted = () => run(async () => setTodos(await client.findCompletedTodos()));
  const findById = (todoId: string) =>
    run(async () => setSelected(await client.findTodoById(todoId)));
  const create = () =>
    run(async () => {
      const todo = await client.createTodo({ title: title.trim() || "New Todo" });
      setTodos([...todos, todo]);
      setTitle("");
    });
  const save = (todo: EditableTodo) =>
    run(async () => {
      const { editing: _editing, ...rest } = todo;
      await client.updateTodo(rest);
      setTodos(todos.map((t) => (t._id === todo._id ? rest : t)));
    });
  const remove = (todoId: string) =>
    run(async () => {
      await client.deleteTodo(todoId);
      setTodos(todos.filter((t) => t._id !== todoId));
      if (selected?._id === todoId) setSelected(null);
    });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first load from the server
    void findAll();
  }, []);

  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          id="wd-lab6-find-all-todos"
          className="rounded bg-neutral-200 px-3 py-1.5 text-sm"
          onClick={findAll}
        >
          Find all
        </button>
        <button
          type="button"
          id="wd-lab6-find-completed-todos"
          className="rounded bg-neutral-200 px-3 py-1.5 text-sm"
          onClick={findCompleted}
        >
          Find completed
        </button>
        <input
          id="wd-lab6-todo-title"
          placeholder="New todo title"
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          type="button"
          id="wd-lab6-create-todo"
          className="rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white"
          onClick={create}
        >
          Create
        </button>
      </div>
      {error && (
        <p id="wd-lab6-todos-error" className="rounded bg-red-100 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      )}
      <ul id="wd-lab6-todo-list" className="max-w-xl">
        {todos.map((todo) => (
          <li key={todo._id} className="flex items-center gap-2 border-b border-neutral-200 py-1">
            <input
              type="checkbox"
              className="wd-lab6-todo-completed"
              checked={todo.completed}
              onChange={(e) => save({ ...todo, completed: e.target.checked })}
            />
            {todo.editing ? (
              <input
                className="wd-lab6-todo-edit-title flex-1 rounded border border-neutral-300 px-2 py-0.5 text-sm"
                defaultValue={todo.title}
                onChange={(e) =>
                  setTodos(todos.map((t) => (t._id === todo._id ? { ...t, title: e.target.value } : t)))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") save(todo);
                }}
              />
            ) : (
              <span
                className={`wd-lab6-todo-title flex-1 cursor-pointer ${todo.completed ? "line-through" : ""}`}
                onClick={() => findById(todo._id)}
                title="Find by ID"
              >
                {todo.title}
              </span>
            )}
            {todo.editing ? (
              <FaCheck
                className="wd-lab6-save-todo cursor-pointer text-green-600"
                onClick={() => save(todo)}
              />
            ) : (
              <FaPencilAlt
                className="wd-lab6-edit-todo cursor-pointer text-yellow-500"
                onClick={() =>
                  setTodos(todos.map((t) => (t._id === todo._id ? { ...t, editing: true } : t)))
                }
              />
            )}
            <FaTrash
              className="wd-lab6-delete-todo cursor-pointer text-red-600"
              onClick={() => remove(todo._id)}
            />
          </li>
        ))}
      </ul>
      {selected && (
        <pre id="wd-lab6-selected-todo" className="mt-2 max-w-xl overflow-x-auto rounded bg-neutral-100 p-2 text-xs">
          {JSON.stringify(selected, null, 2)}
        </pre>
      )}
    </div>
  );
}
