import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const LAB6_API = `${HTTP_SERVER}/api/lab6`;
const TODOS_API = `${LAB6_API}/todos`;
const USERS_API = `${HTTP_SERVER}/api/users`;

export type ConnectionStatus = {
  readyState: number;
  state: string;
  database: string;
  remote: boolean;
  host: string;
};
export type Todo = {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
};
export type LabUser = {
  _id: string;
  username: string;
  password?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  role: string;
};

export const fetchConnectionStatus = async (): Promise<ConnectionStatus> => {
  const { data } = await axios.get(`${LAB6_API}/connection`);
  return data;
};

export const findAllTodos = async (): Promise<Todo[]> => {
  const { data } = await axios.get(TODOS_API);
  return data;
};
export const findCompletedTodos = async (): Promise<Todo[]> => {
  const { data } = await axios.get(TODOS_API, { params: { completed: true } });
  return data;
};
export const findTodoById = async (todoId: string): Promise<Todo> => {
  const { data } = await axios.get(`${TODOS_API}/${todoId}`);
  return data;
};
export const createTodo = async (todo: Partial<Todo>): Promise<Todo> => {
  const { data } = await axios.post(TODOS_API, todo);
  return data;
};
export const updateTodo = async (todo: Todo) => {
  const { data } = await axios.put(`${TODOS_API}/${todo._id}`, todo);
  return data;
};
export const deleteTodo = async (todoId: string) => {
  const { data } = await axios.delete(`${TODOS_API}/${todoId}`);
  return data;
};

export const findUsers = async (role: string, name: string): Promise<LabUser[]> => {
  const params = role ? { role } : name ? { name } : {};
  const { data } = await axios.get(USERS_API, { params });
  return data;
};
export const findUserById = async (userId: string): Promise<LabUser> => {
  const { data } = await axios.get(`${USERS_API}/${userId}`);
  return data;
};
export const createUser = async (user: Partial<LabUser>): Promise<LabUser> => {
  const { data } = await axios.post(USERS_API, user);
  return data;
};
export const updateUser = async (user: Partial<LabUser> & { _id: string }) => {
  const { data } = await axios.put(`${USERS_API}/${user._id}`, user);
  return data;
};
export const deleteUser = async (userId: string) => {
  const { data } = await axios.delete(`${USERS_API}/${userId}`);
  return data;
};
