"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import PeopleTable from "../Table";
import * as client from "../../../client";
import type { User } from "../../../../account/users/page";

export default function PeopleTablePage() {
  const params = useParams<{ cid: string }>();
  const cid = params.cid ?? "RS101";
  const [users, setUsers] = useState<User[]>([]);
  const fetchUsers = async () => {
    const enrolled = await client.findUsersForCourse(cid);
    setUsers(enrolled);
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- loads the enrolled users from the server
    void fetchUsers();
  }, [cid]);
  return <PeopleTable users={users} fetchUsers={() => void fetchUsers()} />;
}
