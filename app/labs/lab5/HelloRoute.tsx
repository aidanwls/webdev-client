export const fetchHello = async () => {
  const response = await fetch("/api/lab5/hello");
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
};