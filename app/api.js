const BASE = "https://jsonplaceholder.typicode.com";

export async function getUsers() {
  const res = await fetch(`${BASE}/users`);
  const data = await res.json();
  return data;
}

 export async function getPostsByUser(userId) {
  const res = await fetch(`${BASE}/posts?userId=${userId}`);
  const data = await res.json();
  return data;
}
