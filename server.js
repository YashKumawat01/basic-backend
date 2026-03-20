// Server start here server.js

const app = require("./src/app")

const PORT = 3000;

app.listen(PORT,(req,res)=>{

  console.log(`Server is running on PORT : ${PORT}`)
})