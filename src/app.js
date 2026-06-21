import express from "express";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(corsConfig);
app.use(cookieParser());
app.use(morgan("dev"));



app.use("/api/v1", MainRouter);


app.use(notFound);
app.use(errorHandler);