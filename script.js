document.querySelector("form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Pesan berhasil dikirim!");
});


// ===== ALERT SAAT FORM DIKIRIM =====
const form = document.querySelector('.kontak-form');

form.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Pesan berhasil dikirim!');
    form.reset();
});
