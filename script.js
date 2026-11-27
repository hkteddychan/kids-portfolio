document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // Project filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'block';
          setTimeout(() => card.style.opacity = '1', 10);
        } else {
          card.style.opacity = '0';
          setTimeout(() => card.style.display = 'none', 300);
        }
      });
    });
  });

  // File upload preview
  const fileInput = document.getElementById('file');
  const filePreview = document.getElementById('file-preview');

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) {
      filePreview.innerHTML = '';
      return;
    }

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        filePreview.innerHTML = `<img src="${event.target.result}" alt="預覽">`;
      };
      reader.readAsDataURL(file);
    } else {
      filePreview.innerHTML = `<p>已選擇檔案：${file.name}</p>`;
    }
  });

  // Form submission (demo)
  const form = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const name = formData.get('name');
    const file = formData.get('file');

    // Simulate success
    formMessage.textContent = `謝謝 ${name}！您的訊息已收到。${file && file.size > 0 ? '作品已成功上傳。' : ''}`;
    formMessage.className = 'form-message success';
    form.reset();
    filePreview.innerHTML = '';

    setTimeout(() => {
      formMessage.className = 'form-message';
    }, 5000);
  });
});
