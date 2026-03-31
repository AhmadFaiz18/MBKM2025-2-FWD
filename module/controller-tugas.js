import users from "./data-tugas.js";

const index = () => {
    console.log("Daftar Pengguna:");

    users.map((user,index) => {
        console.log(`${index + 1}. ${user.nama},  ${user.umur},  ${user.alamat},  ${user.email}`
        );
    });
};

//menambahkan data 
const store = (user) => {
    users.push(user);
    console.log("Data pengguna berhasil ditambahkan.");
};

//menghapus data
const destroy = () => {
    const deleted = users.pop();
    console.log("Data berhasil dihapus:", deleted.nama);
};

export { index, store, destroy };