"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaPlus, FaSearch } from "react-icons/fa";
import AssignmentItem from "./AssignmentItem";
import {
  emptyAssignment,
  useAssignmentsStore,
  type Assignment,
} from "../../../store/assignmentsStore";
import * as client from "../../client";

export default function Assignments() {
  const { cid } = useParams<{ cid: string }>();
  const courseId = String(cid);
  const allAssignments = useAssignmentsStore((state) => state.assignments);
  const setAssignments = useAssignmentsStore((state) => state.setAssignments);
  const addAssignment = useAssignmentsStore((state) => state.addAssignment);
  const updateAssignment = useAssignmentsStore((state) => state.updateAssignment);
  const deleteAssignment = useAssignmentsStore((state) => state.deleteAssignment);
  const assignments = allAssignments.filter((assignment) => assignment.course === cid);
  // _id is left undefined so JSON drops it and the server assigns one.
  const draft = { ...emptyAssignment, _id: undefined, course: courseId };

  useEffect(() => {
    const load = async () => {
      setAssignments(await client.findAssignmentsForCourse(courseId));
    };
    load();
  }, [courseId]);

  const onAddAssignment = async () => {
    const created = await client.createAssignmentForCourse(courseId, draft);
    addAssignment(created);
  };
  const onUpdateAssignment = async (assignment: Assignment) => {
    const saved = await client.updateAssignment(assignment);
    updateAssignment(saved);
  };
  const onDeleteAssignment = async (assignmentId: string) => {
    await client.deleteAssignment(assignmentId);
    deleteAssignment(assignmentId);
  };

  return (
    <div id="wd-assignments">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="relative">
          <FaSearch className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-neutral-500" />
          <input
            placeholder="Search for Assignments"
            id="wd-search-assignment"
            className="rounded border py-1.5 pr-3 pl-9 text-sm"
          />
        </div>
        <div className="flex gap-2">
          <button
            id="wd-add-assignment-group"
            type="button"
            className="inline-flex items-center gap-1 rounded border px-3 py-1.5 text-sm"
          >
            <FaPlus /> Group
          </button>
          <Link
            id="wd-add-assignment"
            href={`/courses/${cid}/assignments/new`}
            className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white no-underline"
          >
            <FaPlus /> Assignment
          </Link>
        </div>
      </div>
      <h3
        id="wd-assignments-title"
        className="mb-3 flex items-center justify-between rounded bg-neutral-200 p-3 text-lg"
      >
        <span>ASSIGNMENTS 40% of Total</span>
        <button
          type="button"
          id="wd-quick-add-assignment"
          className="rounded border bg-white px-2 py-0.5 text-sm"
          onClick={onAddAssignment}
          title="Add a new assignment"
        >
          <FaPlus />
        </button>
      </h3>
      <ul id="wd-assignment-list" className="m-0 list-none p-0">
        {assignments.map((assignment) => (
          <AssignmentItem
            key={assignment._id}
            cid={cid}
            aid={assignment._id}
            title={assignment.title}
            details={`Multiple Modules | Not available until ${assignment.available} | Due ${assignment.due} | ${assignment.points} pts`}
            onDelete={onDeleteAssignment}
          />
        ))}
      </ul>
    </div>
  );
}
