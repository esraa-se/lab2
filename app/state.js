export const state = {
  selectedUserId: null,
  posts: [],
  searchText: ""
};

export function applyFilter(posts, searchText) {
  const q = searchText.trim().toLowerCase();
  if (!q) return posts;
  return posts.filter(p => p.title.toLowerCase().includes(q));
}