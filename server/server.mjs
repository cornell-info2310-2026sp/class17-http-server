import path from 'path'
import { fileURLToPath } from 'url'
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
const port = process.env.PORT || 8080
const app = express()
app.use(cors())
app.use(express.json())

// log every request to the console
app.use((req, res, next) => {
  // eslint-disable-next-line no-console
  console.log('>', req.method, req.path + (Object.keys(req.query).length > 0 ? `?${new URLSearchParams(req.query).toString()}` : ''))
  next()
})

// Delay every request by a few seconds (helps to demonstrate that data is coming from another source.)
app.use((req, res, next) => {
  // DO NOT REMOVE. DO NOT MODIFY.
  const delay = 1 * 1000
  setTimeout(() => {
    next()
  }, delay)
})

///////////////////////////////////////////

// ---> Change nothing above this line <---


// path to the public folder
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const publicPath = path.join(__dirname, 'public')

// GET: / or GET: /index.html
app.get(['/', '/index.html'], async (req, res) => {
  // TODO: serve the index.html file located in publicPath
})

// GET: /styles/site.css
app.get('/styles/site.css', async (req, res) => {
  // TODO: serve the file located in publicPath
})


// TODO:  GET: /api/documents


///////////////////////////////////////////

// ---> Change nothing below this line <---

/* eslint-disable no-console, no-unused-vars */

// 404 - not found
app.use((req, res, next) => {
  res.status(404).json({ message: 'resource ' + req.url + ' not found' })
})

// 500 - Any server error
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).send()
})

// start server on port
const server = app.listen(port, () => {
  console.log(`app listening on http://localhost:${port}/`)
})
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`error: port ${port} is already in use!`, 'kill this server! (control + c)')
    process.exit(1)
  } else {
    console.error('server error:', error)
  }
})
