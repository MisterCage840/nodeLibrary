const { Router } = require("express")
const bookRouter = Router()

bookRouter.get("/", (req, res) => {
  res.send("All books")
})

bookRouter.get("/:bookTitle", (req, res) => {
  const { bookTitle } = req.params
  res.send(`Book Title: ${bookTitle}`)
})

bookRouter.get("/:bookTitle/reserve", (req, res) => {
  const { bookTitle } = req.params
  res.send(`Book Title: ${bookTitle} | Reserved or not?`)
})

bookRouter.post("/:bookTitle/reserve", (req, res) => {
  const { bookTitle } = req.params
  res.send(`Book Title: ${bookTitle} is reserved now!`)
})

module.exports = bookRouter
