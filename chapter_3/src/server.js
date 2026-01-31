import express from 'express'
import path, {dirname} from 'path'
import { fileURLToPath } from 'url'
import authRoutes from './routes/authRoutes.js'
import todoRoutes from './routes/todoRoutes.js'
import authMiddleWare from './middleware/autMiddleware.js'

const app = express ()
const PORT = process.env.PORT || 5024
const apiBase = 'http://localhost:5024/';


//Get the file path from the url of th current module
const __filename = fileURLToPath(import.meta.url)

// Get the directory name from the file path
const __dirname = dirname(__filename)

//MIDDLE WARE - Incoming data: JSON → parsed into JS object (express.json())
app.use(express.json())
//Serve html file from the /public dir.
//Tells express to serve all the files from the public folder as static assests / file
//Any req for the css
app.use(express.static(path.join(__dirname, '../public'))) //Code is telling where to find /pub. dir.
//Public is holding static files


// Serving the html file form the /public directory
//path.join joins multiple paths. 
app.get('/', (req, res)=>{
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})


//Routes
app.use('/auth', authRoutes)
app.use('/todos', authMiddleWare, todoRoutes)





app.listen(PORT, () => {
  console.log(`Legends Server has started on port: ${PORT}`)
});