let container = document.getElementById("container");
let gambar = document.getElementById("gambar");
let clickCount = 0;

function tambahGambar() {
    clickCount++;

    if (clickCount === 1){
        // Klik pertama: Menampilkan gambar dengan menghapus latar belakang warna
        container.classList.remove("background-color");
        gambar.style.display = "block";
    }else{
        // Klik kedua dan seterusnya: Menambahkan gambar di bawahnya let imageContainer = document.getElementById("image-container");
        let imageContainer = document.getElementById("image-container");

        if (!imageContainer){
            imageContainer = document.createElement("div");
            imageContainer.id = "image-container";
            document.body.appendChild(imageContainer);
        }
        let gambarBaru = document.createElement("img");
        gambarBaru.src = "image3.jpg";
        gambarBaru.alt = "Gambar Tambahan";
        imageContainer.appendChild(gambarBaru);
        }
    }
