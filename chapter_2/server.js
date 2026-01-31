// Address of the server is:
// URL -> http://localhost:2424
// IP -> 127.0.0.1:2424
const express = require ('express')

const app = express()
const PORT = 2424

let data =  ['james','sarah']


// Middleware
app.use(express.json())

// ENDPOINTS-HTTP verbs (method) and routes (or paths)
// The method informs the nature of request and the route is further subdirectory  (basically we direct the request to the body of code to respond approproitely, and the locations or routes are called endpoints)


// Type 1 Website endpoints(sending back html or websote)
app.get('/', (req, res) => {
  // This is and endpoint number 1 - /
  console.log('Legend', req.method)
  res.send(`
    <body style ="background:orange;
    color:red;">
      <h1>DATA:</h1>
      <p>${JSON.stringify(data)}</p>
      <a href = "/dashboard"><button>Dashboard</button></a>
      <a href = "/cart"><button>Checkout Cart </button></a>
      <a href = "http://localhost:2424/api/data"><button>Delete</button></a>
    </body>`)
});

app.get ('/dashboard', (req, res) => {
  console.log('We have hit and end point for dashboard', req.method)
  res.send(`
    <body style ="background:pink;
    color: black;"
    <h1> Dashboard </h1>
    <a href = "/"><button>Home Page </button></a>
    <a href = "/cart"><button>Checkout Cart </button></a>
    </body>`)
});

app.get('/cart', (req, res)=>{
  res.send(`<h1>Checkout Cart</h1>
    <a href = "/"><button>Home Page </button></a>`)
})



// Type 2 API endpoints
// Sending back data

//CRUD action- Method: create(post) read(get)
//update(put) and delete(delete)

app.get('/api/data', (req,res)=>{
  console.log('This is for Data')
  res.send(data)
})

app.post('/api/data',  (req, res)=> {
  //Create a user for sign up bottom
  //Button handles the new entry
  const newEntry = req.body
  console.log(newEntry)
  data.push(newEntry.name)
  data.push(newEntry.school)
  res.sendStatus(201)
})

app.delete ('/api/data', (req, res)=>{
    data.pop()
    console.log('Deleted element off the end')
    res.sendStatus(203)
})

app.listen(PORT, () => console.log (`Server has started on ${PORT}`))