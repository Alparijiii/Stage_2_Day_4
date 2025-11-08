import express from "express";
import  { router } from "./routes/product";

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.use((err:any, req: any, res: any, next: any) => {
    console.log(err);
    res
    .status(err.status || 500)
    .json({error: err.message || "internal server error"});
});

app.use("/api/v1", router);


app.listen(process.env.PORT, ()=> {
    console.log(`Server is running at http://localhost:4000`);
});