"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

type Assignment = {
  id?: number;
  title?: string;
  description?: string;
  due?: string;
  completed?: boolean;
  score?: number;
};
export default function WorkingWithRemoteObjectsAsync() {
  const [assignment, setAssignment] = useState<Assignment>({});
  const fetchAssignment = async () => {
    setAssignment(await client.fetchAssignment());
  };
  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title ?? ""));
  };
  useEffect(() => {
    fetchAssignment();
  }, []);
  return (
    <div id="wd-working-with-remote-objects-async">
      <h3>Working With Remote Objects Asynchronously</h3>
      <h4>Assignment</h4>
      <input
        id="wd-assignment-title-async"
        value={assignment.title ?? ""}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
      />
      <br />
      <button
        id="wd-update-assignment-title-async"
        type="button"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={updateTitle}
      >
        Update Title
      </button>
      <pre id="wd-assignment-json">{JSON.stringify(assignment, null, 2)}</pre>
    </div>
  );
}
