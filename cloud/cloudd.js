function tambahJadwal() {
    const kegiatan = document.getElementById("kegiatan").value;
    const jam = document.getElementById("jam").value;
    const list = document.getElementById("list");

    if (kegiatan === "" || jam === "") {
        alert("Isi kegiatan dan jam!");
        return;
    }

    const li = document.createElement("li");

    li.textContent = `${jam} - ${kegiatan}`;

    const btn = document.createElement("button");
    btn.textContent = "X";
    btn.classList.add("hapus");

    btn.onclick = function () {
        li.remove();
    };

    li.appendChild(btn);
    list.appendChild(li);

    // reset input
    document.getElementById("kegiatan").value = "";
    document.getElementById("jam").value = "";
    list.scrollTop = list.scrollHeight;
}