const express = require("express");
require("dotenv").config();
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const userRouter = require("./routes/userRoute");
const servicesRoute = require("./routes/serviceRoute");
const bookingRoute = require("./routes/bookingRoute");
const roleRoute = require("./routes/roleRoute");
const productRoute = require("./routes/productRoute");
const videoRoute = require("./routes/videoRoute");

app.use("/user", userRouter);
app.use("/services", servicesRoute);
app.use("/booking", bookingRoute);
app.use("/role", roleRoute);
app.use("/products", productRoute);
app.use("/videos", videoRoute);


app.get("/health", (_req, res) => {
  res.json({ success: true, clinic: "DermaCare" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
