// menambahkan class loaded setelah jendela selesai dimuat (untuk memicu animasi)
window.addEventListener('load', function() {
  // beri jeda kecil agar transisi terlihat lebih halus
  setTimeout(function() {
    document.body.classList.add('loaded');
  }, 100);
});

// fungsi tombol
function halo() {
  alert("Halo! Ini tombol dari website profil saya.");
}
