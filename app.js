const express = require("express");

const app = express();


app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
  res.send(`
    <h1 style="color:black; font-weight:bold;">Welcome</h1>
    <p>Please enter your name to receive a greeting.</p>

    <form method="POST" action="/submit">
      <input type="text" name="username" placeholder="Enter your name">
      <button type="submit">Get Greeting</button>
    </form>
  `);
});


app.post("/submit", (req, res) => {
  const name = req.body.username;
  res.redirect(`/greet?name=${name}`);
});


app.get("/greet", (req, res) => {
  const name = req.query.name;

  res.send(`
    <h1>Hello, ${name}!</h1>
    <a href="/">Go Back</a>
  `);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});