const lines = [
    "Con tuất Duy Anh đỉnh cao vũ trụ! 🐶",
    "Chúa tể sủa gắt, top 1 server lỏ! 🔥",
    "Hệ thống Deephack công nhận: Tuất Duy Anh cực gắt! ⚡",
    "Admin Duy Anh uy tín số một Việt Nam! 👑",
    "Đẳng cấp con tuất sủa vang bốn phương! 🚀",
    "Huyền thoại sủa đêm không bao giờ mệt! 🌙"
];

let idx = 0;
const sloganEl = document.getElementById('dynamic-slogan');

function updateSlogan() {
    sloganEl.style.opacity = 0;
    setTimeout(() => {
        sloganEl.innerText = lines[idx];
        sloganEl.style.opacity = 1;
        idx = (idx + 1) % lines.length;
    }, 300);
}

setInterval(updateSlogan, 2200);
updateSlogan();
