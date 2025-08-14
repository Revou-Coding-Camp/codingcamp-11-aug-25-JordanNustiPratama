document.getElementById('messageForm').addEventListener('submit', function(e) {
    e.preventDefault();
    // Massage Us
    // Ambil nilai input
    const nama = document.getElementById('name').value;
    const tanggal = document.getElementById('birthdate').value;
    const gender = document.querySelector('input[name="gender"]:checked') ? document.querySelector('input[name="gender"]:checked').value : '';
    const pesan = document.getElementById('pesan').value;

    // Ambil tanggal dan waktu saat ini
    const now = new Date();
    const tanggalWaktu = now.toLocaleString();

    // Tampilkan hasil input ke div
    document.getElementById('output').innerHTML = `
        <p><strong>Waktu Input:</strong> ${tanggalWaktu}</p>
        <p><strong>Nama:</strong> ${nama}</p>
        <p><strong>Tanggal Lahir:</strong> ${tanggal}</p>
        <p><strong>Jenis Kelamin:</strong> ${gender}</p>
        <p><strong>Pesan:</strong> ${pesan}</p>
    `;

    // Reset form
    document.getElementById('messageForm').reset();
});

console.log("Script loaded successfully!");

welcomeSpeech();

function welcomeSpeech() {
    let userName = prompt("Masukkan nama Anda:");
    if (userName) {
        document.getElementById('user-greeting').textContent = userName;
    }
}
