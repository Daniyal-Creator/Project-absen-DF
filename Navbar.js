// Toggle Sidebar Function
const sidebar = document.querySelector('.sidebar');
const toggleBtn = document.querySelector('.toggle-btn');

// Event listener untuk toggle button
toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('close');
});

// Optional: Menutup sidebar saat klik di luar sidebar (untuk mobile)
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
            sidebar.classList.add('close');
        }
    }
});

// Optional: Responsive - tutup sidebar otomatis di layar kecil
window.addEventListener('resize', () => {
    if (window.innerWidth <= 768) {
        sidebar.classList.add('close');
    }
});