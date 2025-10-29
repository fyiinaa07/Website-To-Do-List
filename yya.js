function tambahTugas() {
    const mapel = document.getElementById("mapel").value;
    const judul = document.getElementById("judul").value;
    const tanggal = document.getElementById("tanggal").value;
  
    if (!mapel || !judul || !tanggal) return alert("Semua field harus diisi!");
  
    const tugasBaru = document.createElement("div");
    tugasBaru.className = "task";
  
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "checkbox";
  
    checkbox.addEventListener("change", function() {
      if (checkbox.checked) {
        tugasBaru.classList.add("completed");
      } else {
        tugasBaru.classList.remove("completed");
      }
    });
  
    const content = document.createElement("div");
    content.className = "task-content";
  
    const judulMapel = document.createElement("h4");
    judulMapel.textContent = mapel;
  
    const judulTugas = document.createElement("p");
    judulTugas.textContent = judul;
  
    const due = document.createElement("p");
    due.innerHTML = `Due Date: <span>${tanggal}</span>`;
  
    const hapus = document.createElement("button");
    hapus.textContent = "Hapus";
    hapus.className = "hapus-btn";
    hapus.addEventListener("click", function() {
      alert("Tugas berhasil dihapus!");
      document.getElementById("listTugas").removeChild(tugasBaru);
    });
  
    content.appendChild(judulMapel);
    content.appendChild(judulTugas);
    content.appendChild(due);
    content.appendChild(hapus);
  
    tugasBaru.appendChild(checkbox);
    tugasBaru.appendChild(content);
  
    document.getElementById("listTugas").appendChild(tugasBaru);
  
    // Kosongkan input
    document.getElementById("mapel").value = "";
    document.getElementById("judul").value = "";
    document.getElementById("tanggal").value = "";
  }
  