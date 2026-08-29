/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Diekstrak dari logo Dharma Giri
        primary: "#21494A",   // Hijau Teal/Laut Dalam 
        secondary: "#C4A771", // Emas/Kuning Pudar 
        surface: "#EAE3C9",   // Krem Pasir 
        light: "#F9F7F1",     // Putih Tulang
      },
      fontFamily: {
        // Mengganti font sans bawaan dengan Inter
        sans: ['Inter', 'sans-serif'],
        // Menambahkan Playfair Display sebagai font serif
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}