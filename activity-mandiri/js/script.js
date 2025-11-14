function fn_ValForm() {
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();

    // Regular expression untuk validasi email
    var emailPattern = /^[a-z0-9][a-z0-9_\.-]{0,}[a-z0-9]@[a-z0-9][a-z0-9_\.-]{0,}[a-z0-9][\.][a-z0-9]{2,4}$/;

    // Cek field kosong
    if (name === "" || email === "" || message === "") {
        alert("Semua field harus diisi!");
        return false;
    }

    // Validasi format email
    if (!emailPattern.test(email)) {
        alert("Format email tidak valid!");
        return false;
    }

    // Jika semua valid
    alert("Form berhasil dikirim!");
    return true;
}
