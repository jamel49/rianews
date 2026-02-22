document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('welcomeBtn');
    const msg = document.getElementById('surprise');

    btn.addEventListener('click', () => {
        alert("يا هلا بكِ في الرياض! 🌴");
        msg.style.display = 'block';
        btn.innerHTML = "تم الترحيب ✅";
        btn.style.background = "#a29bfe";
    });
});
