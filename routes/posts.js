const express = require("express")
const router = express.Router()

const Post = require("../models/Post")


router.get("/", async (req,res)=>{

 const posts = await Post.find()

 res.json(posts)

})


router.post("/", async (req,res)=>{

 const post = await Post.create(req.body)

 res.status(201).json(post)

})


router.get("/:id", async (req,res)=>{

 const post = await Post.findById(req.params.id)

 res.json(post)

})


 router.delete("/:id", async (req,res)=>{

  await Post.findByIdAndDelete(req.params.id)

  res.json({message:"Deleted"})

})

router.put("/:id", async (req,res)=>{

  const post = await Post.findByIdAndUpdate(
    req.params.id,
    req.body,
    {new:true}
  )

  res.json(post)

})

module.exports = router