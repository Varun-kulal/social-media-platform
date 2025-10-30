// script.js

function createPost() {
  const content = document.getElementById('postContent').value;
  const imageInput = document.getElementById('imageInput');
  const reader = new FileReader();

  if (!content && !imageInput.files[0]) {
    alert('Please write something or upload an image.');
    return;
  }

  reader.onload = function () {
    const post = {
      text: content,
      image: reader.result || null,
      timestamp: new Date().toLocaleString(),
    };

    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    posts.unshift(post);
    localStorage.setItem('posts', JSON.stringify(posts));
    renderPosts();
    document.getElementById('postContent').value = '';
    imageInput.value = '';
  };

  if (imageInput.files[0]) {
    reader.readAsDataURL(imageInput.files[0]);
  } else {
    reader.onload();
  }
}

function renderPosts() {
  const feed = document.getElementById('feed');
  const posts = JSON.parse(localStorage.getItem('posts')) || [];

  feed.innerHTML = '';

  posts.forEach((post, index) => {
    const div = document.createElement('div');
    div.className = 'post';
    div.innerHTML = `
      <p>${post.text}</p>
      ${post.image ? `<img src="${post.image}" alt="post image" />` : ''}
      <small>${post.timestamp}</small><br>
      <button onclick="deletePost(${index})" style="background-color: #ff4d4d; margin-top: 5px;">Delete</button>
    `;
    feed.appendChild(div);
  });
}

function deletePost(index) {
  const posts = JSON.parse(localStorage.getItem('posts')) || [];
  posts.splice(index, 1);
  localStorage.setItem('posts', JSON.stringify(posts));
  renderPosts();
}

function clearPosts() {
  localStorage.removeItem('posts');
  renderPosts();
  alert("All posts have been cleared.");
}

window.onload = renderPosts;
