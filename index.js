const express = require("express");
const os = require("os");
const dns = require("dns");
const readFileData = require("./read");

const app = express();
const PORT = 3000;

/* ---------------- TEST ROUTE ---------------- */
app.get("/test", (req, res) => {
  res.send("Test route is working!");
});

/* ---------------- READ FILE ROUTE ---------------- */
app.get("/readfile", (req, res) => {
  const data = readFileData();
  res.send(data);
});

/* ---------------- SYSTEM DETAILS ROUTE ---------------- */
app.get("/systemdetails", (req, res) => {
  const totalMemory = (os.totalmem() / (1024 ** 3)).toFixed(2);
  const freeMemory = (os.freemem() / (1024 ** 3)).toFixed(2);
  const cpuInfo = os.cpus();

  res.json({
    platform: os.platform(),
    totalMemory: `${totalMemory} GB`,
    freeMemory: `${freeMemory} GB`,
    cpuModel: cpuInfo[0].model,
    cpuCores: cpuInfo.length   // Bonus task
  });
});

/* ---------------- GET IP ROUTE ---------------- */
app.get("/getip", (req, res) => {
  dns.lookup("masaischool.com", { all: true }, (err, addresses) => {
    if (err) {
      res.status(500).json({ error: "Unable to fetch IP address" });
    } else {
      res.json({
        hostname: "masaischool.com",
        addresses: addresses   // IPv4 + IPv6
      });
    }
  });
});

/* ---------------- START SERVER ---------------- */
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
