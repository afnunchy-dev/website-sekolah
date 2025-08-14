const toggleBtn = document.createElement('button');
toggleBtn.id = 'toggleModeBtn';
toggleBtn.textContent = 'Mode Gelap';
document.body.appendChild(toggleBtn);

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleBtn.textContent = document.body.classList.contains('dark') ? 'Mode Terang' : 'Mode Gelap';
});

window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if(window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Buat tombol toggle dan tambah ke halaman
const toggleBtn = document.createElement('button');
toggleBtn.id = 'toggleModeBtn';
toggleBtn.textContent = 'Mode Gelap';
document.body.appendChild(toggleBtn);

// Toggle dark mode saat tombol diklik
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleBtn.textContent = document.body.classList.contains('dark') ? 'Mode Terang' : 'Mode Gelap';
});

// Tangani event scroll
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if(window.scrollY > 50) {
    header.classList.add('scrolled'); // tambah class saat scroll > 50
  } else {
    header.classList.remove('scrolled'); // hapus class saat scroll <= 50
  }
});
