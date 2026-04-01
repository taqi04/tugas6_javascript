// controller.mjs
import users from "./data.mjs";

// MELIHAT DATA
const index = () => {
  console.log("\n=== DATA USERS ===");

  users.map((user, i) => {
    console.log(`
    ${i + 1}. Nama   : ${user.nama}
       Umur   : ${user.umur}
       Alamat : ${user.alamat}
       Email  : ${user.email}
    `);
  });
};

// MENAMBAH DATA
const store = (...newUsers) => {
  users.push(...newUsers);
  console.log("\n✅ Data berhasil ditambahkan");
};

// MENGHAPUS DATA
const destroy = (indexUser) => {
  users.splice(indexUser, 1);
  console.log("\n❌ Data berhasil dihapus");
};

export { index, store, destroy };