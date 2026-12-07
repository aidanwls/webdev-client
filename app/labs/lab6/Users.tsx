"use client";
import { useEffect, useState } from "react";
import { FaCheck, FaPencilAlt, FaTrash } from "react-icons/fa";
import * as client from "./client";

export default function Lab6Users() {
  const [users, setUsers] = useState<client.LabUser[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [error, setError] = useState<string | null>(null);

  const run = async (action: () => Promise<void>) => {
    try {
      await action();
      setError(null);
    } catch {
      setError("Request failed. Is webdev-server running and connected?");
    }
  };
  const fetchUsers = (nextRole = role, nextName = name) =>
    run(async () => setUsers(await client.findUsers(nextRole, nextName)));
  const filterByRole = (nextRole: string) => {
    setRole(nextRole);
    setName("");
    void fetchUsers(nextRole, "");
  };
  const filterByName = (nextName: string) => {
    setName(nextName);
    setRole("");
    void fetchUsers("", nextName);
  };
  const createUser = () =>
    run(async () => {
      const user = await client.createUser({
        firstName: "New",
        lastName: `User${users.length + 1}`,
        username: `newuser${Date.now()}`,
        password: "password123",
        email: `email${Date.now()}@neu.edu`,
        role: "USER",
      });
      setUsers([...users, user]);
    });
  const startEditing = (userId: string) =>
    run(async () => {
      const user = await client.findUserById(userId);
      setEditingId(userId);
      setEditName(`${user.firstName ?? ""} ${user.lastName ?? ""}`.trim());
    });
  const saveName = (user: client.LabUser) =>
    run(async () => {
      const [firstName, ...rest] = editName.trim().split(" ");
      const updated = { ...user, firstName, lastName: rest.join(" ") };
      await client.updateUser({ _id: user._id, firstName, lastName: updated.lastName });
      setUsers(users.map((u) => (u._id === user._id ? updated : u)));
      setEditingId(null);
    });
  const deleteUser = (userId: string) =>
    run(async () => {
      await client.deleteUser(userId);
      setUsers(users.filter((u) => u._id !== userId));
    });

  useEffect(() => {
    void fetchUsers();
  }, []);

  return (
    <div id="wd-lab6-users">
      <h3>Users</h3>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          id="wd-lab6-create-user"
          className="rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
          onClick={createUser}
        >
          + Users
        </button>
        <select
          id="wd-lab6-select-role"
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
          value={role}
          onChange={(e) => filterByRole(e.target.value)}
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
        <input
          id="wd-lab6-filter-by-name"
          placeholder="Search by name"
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
          value={name}
          onChange={(e) => filterByName(e.target.value)}
        />
      </div>
      {error && (
        <p id="wd-lab6-users-error" className="rounded bg-red-100 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      )}
      <table id="wd-lab6-users-table" className="w-full max-w-2xl border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Role</th>
            <th className="p-2">Email</th>
            <th className="p-2" />
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="wd-lab6-user-name p-2">
                {editingId === user._id ? (
                  <input
                    className="wd-lab6-edit-user-name rounded border border-neutral-300 px-2 py-0.5"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveName(user);
                    }}
                  />
                ) : (
                  `${user.firstName ?? ""} ${user.lastName ?? ""}`
                )}
              </td>
              <td className="wd-lab6-user-role p-2">{user.role}</td>
              <td className="wd-lab6-user-email p-2">{user.email}</td>
              <td className="p-2 text-nowrap">
                {editingId === user._id ? (
                  <FaCheck
                    className="wd-lab6-save-user me-3 inline cursor-pointer text-green-600"
                    onClick={() => saveName(user)}
                  />
                ) : (
                  <FaPencilAlt
                    className="wd-lab6-edit-user me-3 inline cursor-pointer text-yellow-500"
                    onClick={() => startEditing(user._id)}
                  />
                )}
                <FaTrash
                  className="wd-lab6-delete-user inline cursor-pointer text-red-600"
                  onClick={() => deleteUser(user._id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
