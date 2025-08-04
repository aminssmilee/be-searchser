const express = require("express");
const fetch = require("node-fetch"); 
const app = express();
const PORT = 3000;

// Middleware untuk log permintaan  
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/download/:id/:nama", async (req, res) => {
  const { id, nama } = req.params;

  // Validasi ID
  if (!id || !nama) {
    return res.status(400).send("Parameter tidak lengkap.");
  }

  const fileUrl = `https://drive.google.com/uc?export=download&id=${id}`;

  try {
    const response = await fetch(fileUrl);

    if (!response.ok) {
      return res.status(404).send("File tidak ditemukan.");
    }

    res.setHeader("Content-Disposition", `attachment; filename="${nama}.pdf"`);
    res.setHeader("Content-Type", "application/pdf");

    response.body.pipe(res);
  } catch (error) {
    console.error("Download error:", error);
    res.status(500).send("Terjadi kesalahan saat mengambil file.");
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
});
