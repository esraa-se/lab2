const usersSelect = document.getElementById("usersSelect");
const postsGrid = document.getElementById("postsGrid");
const alertBox = document.getElementById("alertBox");
const loader = document.getElementById("loader");
const emptyState = document.getElementById("emptyState");

export function renderUsers(users) {
  usersSelect.innerHTML = users
    .map(u => `<option value="${u.id}">${u.name}</option>`)
    .join("");
}

export function renderPosts(posts) {
  postsGrid.innerHTML = posts.map(p => `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <h6 class="card-title">${p.title}</h6>
          <p class="card-text">${p.body}</p>
        </div>
      </div>
    </div>
  `).join("");

  emptyState.classList.toggle("d-none", posts.length !== 0);
}

export function showAlert(message) {
  alertBox.innerHTML = `
    <div class="alert alert-danger alert-dismissible fade show">
      ${message}
      <button class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `;
}

export function clearAlert() {
  alertBox.innerHTML = "";
}

export function setLoading(isLoading) {
  loader.classList.toggle("d-none", !isLoading);
}