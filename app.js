const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Memberi tahu server untuk melayani file statis dari folder 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Menjalankan server
app.listen(port, () => {
    console.log(`----------------------------------------------`);
    console.log(`🚀 Aplikasi Eco-Track Berhasil Dijalankan!`);
    console.log(`🌐 Buka di browser: http://localhost:${port}`);
    console.log(`----------------------------------------------`);
});