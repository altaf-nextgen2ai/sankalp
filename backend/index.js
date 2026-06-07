import express from "express";
import { connectDB } from "./utils/db.js";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { ErrorMiddleware } from "./middlewares/error.js";
import userRouter from "./routes/user.js";
import categoryRouter from "./routes/category.js";
import brandRouter from "./routes/brand.js";
import productRouter from "./routes/product.js";
import productDescriptionRouter from "./routes/productDescription.js";
import reviewRouter from "./routes/review.js";
import agentProfileRouter from "./routes/profile.js";
import referralRouter from "./routes/refferal.js";
import referralCodeRouter from "./routes/referralCode.js";
import userAddressRouter from "./routes/userAddress.js";
import codCoolectionRouter from "./routes/codCollection.js";
import orderRouter from "./routes/order.js";
import orderStatusHistoryRouter from "./routes/orderStatusHistory.js";
import paymentRouter from "./routes/payment.js";
import cartRouter from "./routes/cart.js";
import commissionLedgerRouter from "./routes/commissionLedger.js";
import billingRouter from "./routes/billing.js";

dotenv.config();

console.log("App starting...");

const app = express();
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    console.log("Connecting to DB...");
    await connectDB();
    console.log("Database connected!");

    const allowedOrigins = [
      "https://sankalppooja.co.in",
      "https://www.sankalppooja.co.in",
      "http://localhost:5173",
      process.env.FRONTEND_URL,
    ].filter(Boolean);

    const corsOptions = {
      origin: function (origin, callback) {
        // Allow requests with no origin (Postman, curl, mobile apps)
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
        } else {
          callback(new Error(`Not allowed by CORS: ${origin}`));
        }
      },
      credentials: true,
      methods: "GET,POST,PUT,DELETE,PATCH",
      allowedHeaders: "Content-Type,Authorization,Origin,Accept",
    };

    app.use(cookieParser());
    app.use(cors(corsOptions));
    app.use(express.json({ limit: "50mb" }));
    app.use(express.urlencoded({ extended: true, limit: "50mb" }));
    app.use(morgan("dev"));

    // ========== ROUTES ==========
    app.get("/", (req, res) =>
      res.status(200).json({ success: true, message: "API WORKING" })
    );

    app.use("/api/v1/user", userRouter);
    app.use("/api/v1/category", categoryRouter);
    app.use("/api/v1/brand", brandRouter);
    app.use("/api/v1/product", productRouter);
    app.use("/api/v1/productDescription", productDescriptionRouter);
    app.use("/api/v1/cart", cartRouter);
    app.use("/api/v1/review", reviewRouter);
    app.use("/api/v1/agentProfile", agentProfileRouter);
    app.use("/api/v1/referral", referralRouter);
    app.use("/api/v1/referralCode", referralCodeRouter);
    app.use("/api/v1/userAddress", userAddressRouter);
    app.use("/api/v1/codCollection", codCoolectionRouter);
    app.use("/api/v1/order", orderRouter);
    app.use("/api/v1/orderStatusHistory", orderStatusHistoryRouter);
    app.use("/api/v1/payment", paymentRouter);
    app.use("/api/v1/commissionLedger", commissionLedgerRouter);
    app.use("/api/v1/billing", billingRouter);

    app.use(ErrorMiddleware);

    app.listen(PORT, () => {
      console.log(`Server is running on PORT ${PORT}`);
    });
  } catch (error) {
    console.error("STARTUP ERROR");
    console.error(error.stack || error);
    process.exit(1);
  }
};

startServer();
