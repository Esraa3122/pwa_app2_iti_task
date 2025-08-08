const toggleBtn = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

toggleBtn.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});


document.addEventListener('DOMContentLoaded', () => {
  const apiContainer = document.querySelector('#api-posts');

  fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(posts => {
      apiContainer.innerHTML = posts.map(post => `
        <div class="post-card">
          <h3>${post.title}</h3>
          <p>${post.body}</p>
        </div>
      `).join('');
    })
    .catch(() => {
      apiContainer.innerHTML = `
        <div class="post-card error">
          <p>You are offline. Showing cached data if available.</p>
        </div>`;
    });
});



if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('SW registered', reg))
      .catch(err => console.error('SW registration failed', err));
  });
}
