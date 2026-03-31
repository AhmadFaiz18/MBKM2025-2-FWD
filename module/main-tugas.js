import { index,store,destroy } from "./controller-tugas.js";

const main = () => {

    store ({ nama: "Dewi", umur: 25, alamat: "Jl. Merdeka No. 10", email: "dewi@example.com" });
    store ({ nama: "Andi", umur: 30, alamat: "Jl. Kemerdekaan No. 20", email: "andi@example.com" });

    // Menampilkan daftar pengguna setelah penambahan
    index();

    // Menghapus data pengguna terakhir
    destroy();

    //tampilkan daftar pengguna setelah penghapusan
    console.log("\nDaftar Pengguna Setelah dihapus:");
    index();
};

main();