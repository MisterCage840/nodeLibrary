const express = require("express")
const path = require("node:path")
const app = express()
const authorRouter = require("./routes/authorRouter")
const bookRouter = require("./routes/bookRouter")
const indexRouter = require("./routes/indexRouter")

const assetsPath = path.join(__dirname, "public")
app.use(express.static(assetsPath))

const links = [
  { href: "/", text: "Home" },
  { href: "about", text: "About" },
]

const users = ["Rose", "Cake", "Biff"]

app.get("/", (req, res) => {
  res.render("index", { links: links, users: users })
})

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")
// app.get("/", (req, res) => {
//   res.render("index", { links: links })
// })
// app.get("/", (req, res) => {
//   res.render("index", { message: "EJS rocks!" })
// })
app.use("/authors", authorRouter)
app.use("/books", bookRouter)
app.use("/", indexRouter)
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).send(err)
})

const PORT = 3000
app.listen(PORT, (error) => {
  if (error) {
    throw error
  }
  console.log(`Express server running on ${PORT}`)
})
