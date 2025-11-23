const { Router } = require("express")
const indexRouter = Router()
const path = require("path")

indexRouter.get("/", (req, res) => {
  res.send("Homepage")
})

indexRouter.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "about.html"))
})

indexRouter.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "contact.html"))
})

indexRouter.post("/contact", (req, res) => {
  res.send("Contact has been posted")
})

module.exports = indexRouter
