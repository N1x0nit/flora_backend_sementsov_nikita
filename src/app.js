const path = require("path");
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("../docs/openapi.json");
const bouquetsRouter = require("./routes/bouquetsRouter");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

const app = express();

const corsOrigin = process.env.CORS_ORIGIN || "*";
const corsOptions =
  corsOrigin === "*"
    ? {}
    : {
        origin: corsOrigin.split(",").map((origin) => origin.trim()),
      };

app.set("trust proxy", 1);
app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "../public")));

app.get("/api/health", (request, response) => {
  response.status(200).json({ status: "ok" });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use("/api/bouquets", bouquetsRouter);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
