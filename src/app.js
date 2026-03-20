//  Server create here in app.js

const express = require("express");

const app = express();

 // ::::::::::::::  MiddleWare  :::::::::::::::::
//                                                |
app.use(express.json())  //                     <-|


const notes = []

// ***********************  HTTP Methods  *********************

// -----------------------   GET Method   ---------------------------

app.get("/",(req,res)=>{
  
  res.status(200).json({
    message:"Notes successfully fetched",
    notes:notes
  })
})

// -----------------------   GET Method for id   ---------------------------
app.get("/notes/:id",(req,res)=>{
  
  res.status(200).json({
    message:"Notes successfully fetched",
    notes:notes
  })
})

// -----------------------   POST Method   ---------------------------

app.post("/notes",(req,res)=>{

  notes.push(req.body)

  res.status(201).json({message : "note created succesfully"})
})

// -----------------------   DELETE Method   ---------------------------

app.delete("/notes/:index",(req,res)=>{

  const index = req.params.index;

  delete notes[index]

  res.status(200).json({message:"Note Deleted "})
})

// -----------------------   PATCH Method   ---------------------------
app.patch("/notes/:index",(req,res)=>{
  
  const index = req.params.index;
  const description = req.body.description

  notes[index].description=description

  res.status(200).json({message:"Update Succesfully"})
})

module.exports = app;