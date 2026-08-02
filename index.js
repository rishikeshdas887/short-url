const express = require("express");
const urlRoute = require("./routes/url");
const URL = require("./models/url");

const { connectToMongoDB } = require("./connect");

const app = express(); //application banao

const PORT = 8001;
connectToMongoDB(
  "mongodb+srv://rishikeshdas788_db_user:PtxSsc6jXK8oOE7v@url-shortener.jxmuhzw.mongodb.net/?appName=url-shortener",
) //mongodb connect
  .then(() => {
    console.log("Mongodb connected");
  })
  .catch((err) => {
    console.error("err");
    console.eror(err);
  });
app.use(express.json());
app.use("/url", urlRoute);

//routes to get the url
app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    },
  );
  return res.redirect(entry.redirectURL);
});

app.listen(PORT, () => console.log(`Server is running on PORT:${PORT}`));
