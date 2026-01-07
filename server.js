const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const methodOverride = require('method-override')

dotenv.config()

const app = express()
const Quote = require('./models/quote')


app.use(express.urlencoded({ extended: false }))
app.use(methodOverride('_method'))

app.set('view engine', 'ejs')


mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to database!'))
  .catch(() => console.log('Connection failed.'))


app.get('/test', (req, res) => {
  res.send('Server is running ✅')
})



app.get('/quotes', async (req, res) => {
  const quotes = await Quote.find()
  res.render('index', { quotes })
})

app.get('/quotes/new', (req, res) => {
  res.render('new')
})


app.post('/quotes', async (req, res) => {
  await Quote.create(req.body)
  res.redirect('/quotes')
})


app.get('/quotes/:id', async (req, res) => {
  const quote = await Quote.findById(req.params.id)
  res.render('show', { quote })
})


app.get('/quotes/:id/edit', async (req, res) => {
  const quote = await Quote.findById(req.params.id)
  res.render('edit', { quote })
})


app.put('/quotes/:id', async (req, res) => {
  await Quote.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.redirect(`/quotes/${req.params.id}`)
})


app.delete('/quotes/:id', async (req, res) => {
  await Quote.findByIdAndDelete(req.params.id)
  res.redirect('/quotes')
})

app.listen(3000, () => {
  console.log('Listening on port 3000')
})

mongoose.connect(process.env.MONGODB_URI)

