const express=require("express");
const app=express();
const port=3000;
// const users=require("./MOCK_DATA.json");

app.get("/health",(req,res)=>{
    console.log(res.status);
    res.json({status:"ok"});
})
// app.use(express.urlencoded({extended:false}));
// app.use(express.json());
// app.use((req,res,next)=>{
//     console.log("helo form middleware1");
//     next();
//     // return res.json({msg:"hello from middleware1"});
// })

// app.get("/api/users",(req,res)=>{
//     res.setHeader("X-Myname","Adarsh");  // custom header 
//     console.log(req.header)
//     return res.json(users)
    
// })

// app.get("/users",(req,res)=>{
//     const html=`
//     <ul>
//     ${users.map(user=>`<li>${user.first_name}</li>`).join("")}
//     </ul>
//     `
//     return res.send(html)
// })
// app.get("/api/users/:id",(req,res)=>{
//     const id=req.params.id;
//     const user=users.find(user=>user.id==id);
//     return res.json(user)
// })
// app.post("/api/users",(req,res)=>{
//     const body=req.body;
//     if(!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title){
//         return res.status(400).json({status:"failed"})
//     }
//     users.push(body);
//     return res.json({status:"pending"})
//     })
//     app.patch("/api/users/:id",(res,req)=>{
//         return res.status(201).json({status:"pending"})
//     })
app.listen(port,()=>console.log(`Server running on port ${port}`));

// other way
//app.route("/api/users").get(()=>{}).post(()=>{}).patch(()=>{})