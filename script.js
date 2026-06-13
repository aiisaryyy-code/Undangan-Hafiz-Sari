// =========================
// Nama tamu otomatis
// =========================

const params = new URLSearchParams(window.location.search);
const guest = params.get("to");

if (guest) {
    document.getElementById("guest").innerHTML =
        decodeURIComponent(guest.replace(/\+/g, " "));
}

// =========================
// Countdown
// =========================


const targetDate = new Date("2026-08-22T09:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = targetDate - now;

    if (distance < 0) {
        document.getElementById("countdown").innerHTML =
            "Hari Bahagia Telah Tiba ❤️";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );

    document.getElementById("countdown").innerHTML =
        `
        <div>${days}<br><small>Hari</small></div>
        <div>${hours}<br><small>Jam</small></div>
        <div>${minutes}<br><small>Menit</small></div>
        <div>${seconds}<br><small>Detik</small></div>
        `;
}

setInterval(updateCountdown, 1000);

updateCountdown();

// =========================
// Salin nomor rekening
// =========================

function copyRek() {

    navigator.clipboard.writeText("1860001119292");

    alert("Nomor rekening berhasil disalin");
}

// =========================
// Tombol buka undangan
// =========================

const openBtn = document.getElementById("open");

if (openBtn) {

    openBtn.addEventListener("click", function () {

        document.querySelector(".intro").scrollIntoView({
            behavior: "smooth"
        });

    });

}
const music=document.getElementById("music");

const btn=document.getElementById("musicBtn");

btn.onclick=function(){

if(music.paused){

music.play();

btn.innerHTML="🎵";

}else{

music.pause();

btn.innerHTML="🔇";

}

}
window.onload=function(){

setTimeout(function(){

document.getElementById("loader").style.display="none";

},2000);

}