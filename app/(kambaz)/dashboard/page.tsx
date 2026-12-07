"use client";

import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import * as client from "../courses/client";
import * as enrollmentsClient from "../enrollments/client";
import { emptyCourse, useCoursesStore, type Course } from "../store/coursesStore";
import { useEnrollmentsStore } from "../store/enrollmentsStore";
import { useAccountContext } from "../account/AccountContext";

export default function Dashboard() {
  const { currentUser } = useAccountContext();
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const setEnrollments = useEnrollmentsStore((state) => state.setEnrollments);
  const [course, setCourse] = useState<Course>(emptyCourse);
  const [enrolledIds, setEnrolledIds] = useState<string[]>([]);

  const reload = async () => {
    try {
      setCourses(await client.fetchAllCourses());
    } catch {
      setCourses([]);
    }
    if (!currentUser) {
      setEnrolledIds([]);
      return;
    }
    const mine: Course[] = await client.findMyCourses();
    setEnrolledIds(mine.map((item) => item._id));
    // The course layout checks this store before letting a user into a course.
    setEnrollments(await enrollmentsClient.findAllEnrollments());
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reload replaces the cached lists
    void reload();
  }, [currentUser]);

  const onAddCourse = async () => {
    await client.createCourse(course);
    await reload();
  };
  const onUpdateCourse = async () => {
    await client.updateCourse(course);
    await reload();
  };
  const onDeleteCourse = async (courseId: string) => {
    await client.deleteCourse(courseId);
    await reload();
  };

  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title">Dashboard</h1>
      <hr />
      <h5 className="flex flex-wrap items-center gap-2">
        New Course
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          id="wd-add-new-course-click"
          onClick={onAddCourse}
        >
          Add
        </button>
        <button
          type="button"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium disabled:opacity-50"
          id="wd-update-course-click"
          onClick={onUpdateCourse}
          disabled={course._id === emptyCourse._id}
          title={
            course._id === emptyCourse._id
              ? "Click Edit on a course first"
              : undefined
          }
        >
          Update
        </button>
      </h5>
      <input
        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.name}
        onChange={(e) => setCourse({ ...course, name: e.target.value })}
        id="wd-course-name"
      />
      <textarea
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        rows={3}
        value={course.description}
        onChange={(e) =>
          setCourse({ ...course, description: e.target.value })
        }
        id="wd-course-description"
      />
      <hr />
      <h2 id="wd-dashboard-published">Published Courses ({courses.length})</h2>
      <hr />
      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {courses.map((c) => (
          <CourseCard
            key={c._id}
            course={c}
            enrolledIds={enrolledIds}
            onChange={reload}
            onEdit={() => setCourse(c)}
            onDelete={() => onDeleteCourse(c._id)}
          />
        ))}
      </div>
    </div>
  );
}
