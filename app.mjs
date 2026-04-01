// app.mjs
import { index, store, destroy } from "./controller.mjs";

const main = () => {

  // tambah minimal 2 data (sesuai tugas)
  store(
    {
      nama: "Khalid",
      umur: 24,
      alamat: "Malang",
      email: "khalid@mail.com"
    },
    {
      nama: "Lina",
      umur: 22,
      alamat: "Surabaya",
      email: "lina@mail.com"
    }
  );

  // tampilkan data
  index();

  // hapus data ke-2
  destroy(1);

  // tampilkan lagi
  index();
};

main();