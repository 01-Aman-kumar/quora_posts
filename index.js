const express=require("express");
const app=express();
const { v4: uuidv4 } = require('uuid');

const path=require("path");
const methodOverride = require('method-override')
const port=8080;

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride('_method'))

app.listen(port,()=>{
    console.log("server is running on Port "+port);
})

let posts=[
    {
        id:uuidv4(),
        username:"aman kumar",
        content:"i love developing website"
    },
    {
        id:uuidv4(),
        username:"Rahul raj",
        content:"Hard work is necessary to achieve goal"
    },
    {
        id:uuidv4(),
        username:"vikram kumar",
        content:"hello world, this is my first post"
    },
]

app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
})

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
})

app.post("/posts",(req,res)=>{
    let {username,content}=req.body;
    let id=uuidv4();
    posts.push({id,username,content});
    res.redirect("/posts");
})

//Show post in detail
app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((el)=>{
        return el.id===id;
    })
    // console.log(post.username);
    res.render("show.ejs",{post});
})

//Update post with id
app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let newContent=req.body.content;
    let post=posts.find((el)=>{
        return el.id===id;
    })
    post.content=newContent;
    // console.log(post);
    res.redirect("/posts");
    
})
app.get("/posts/:id/edit",(req,res)=>{
    let{id}=req.params;
    // console.log(id);
    let post=posts.find((el)=>{
        return el.id===id;
    })
    // console.log(post);
    res.render("edit.ejs",{post});
})

//Delete Post using id
app.delete("/posts/:id",(req,res)=>{
    let{id}=req.params;
    posts=posts.filter((p)=>id!==p.id);
    res.redirect("/posts")
})