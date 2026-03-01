import { getUsers, getPostsByUser } from "./api.js";
import { renderUsers, renderPosts, showAlert, clearAlert, setLoading } from "./ui.js";
import { state, applyFilter } from "./state.js";

const usersSelect = document.getElementById("usersSelect");
const searchInput = document.getElementById("searchInput");
const reloadBtn = document.getElementById("reloadBtn");

function loadUsers() {
  setLoading(true);
  clearAlert();

  getUsers()
    .then(users => {
      renderUsers(users);
      state.selectedUserId = users[0]?.id;
      if (state.selectedUserId) {
        usersSelect.value = state.selectedUserId;
        return loadPosts(state.selectedUserId);
      }
    })
    .catch(err => showAlert(err.message))
    .finally(() => setLoading(false));
}

function loadPosts(userId) {
  setLoading(true);
  clearAlert();

  return getPostsByUser(userId)
    .then(posts => {
      state.posts = posts;
      const filtered = applyFilter(state.posts, state.searchText);
      renderPosts(filtered);
    })
    .catch(err => showAlert(err.message))
    .finally(() => setLoading(false));
}

usersSelect.addEventListener("change", e => {
  state.selectedUserId = e.target.value;
  loadPosts(state.selectedUserId);
});

searchInput.addEventListener("input", e => {
  state.searchText = e.target.value;
  const filtered = applyFilter(state.posts, state.searchText);
  renderPosts(filtered);
});

reloadBtn.addEventListener("click", () => {
  if (state.selectedUserId) loadPosts(state.selectedUserId);
});

loadUsers();