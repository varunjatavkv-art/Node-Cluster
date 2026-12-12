import cluster from "cluster";
import os from "os";
import express from "express";

const totalCPUs = os.cpus().length;

if (cluster.isPrimary) {
  for (let i = 0; i < totalCPUs; i++) {
    cluster.fork();
  }
  // console.log(`server id is: ${process.pid}`);
} else {
  const app = express();
  const PORT = 8000;

  app.get("/", (req, res) => {
    res.json({ message: `Server is running and the id is: ${process.pid}` });
  });

  app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
  });
}
