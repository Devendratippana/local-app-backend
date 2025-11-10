import express from "express";
import cors from "cors";
import connectToDatabase from "./db.js";
import guideRoutes from "./routes/guideRoutes.js";
import AuthRouter from "./routes/auth.js";
import guidesAdmin from "./routes/guideAdmin.js";
import bookingsPublic from "./routes/guideBooking.js";
import bookingsAdmin from "./routes/adminBooking.js";
const app = express();

connectToDatabase();

app.use(cors());
app.use(express.json());
app.use("/auth", AuthRouter);
app.use("/api/guides", guideRoutes);
app.use("/api/admin/guides", guidesAdmin);
app.use("/api/bookings", bookingsPublic);
app.use("/api/admin/bookings", bookingsAdmin);

app.listen(4000, () => {
  console.log(`server is running at local host 4000`);
});
