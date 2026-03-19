const express = require("express")
const morgan = require("morgan")
const path = require("path")

const app = express()

// Middleware
app.use(express.urlencoded({ extended : true }))
app.use(morgan("dev"))

// Serve form
app.use(express.static(path.join(__dirname , "public")))


// Handle form submission

app.post("/submit" , (req , res) => {

const { name , branch , year } = req.body

res.send(`
<!DOCTYPE html>
<html>
<head>

<title>Submitted Information</title>

<style>

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:'Segoe UI',sans-serif;
}

body{
height:100vh;
background:#0f172a;
display:flex;
justify-content:center;
align-items:center;
color:white;
}

/* Glass Container */
.container{
width:420px;
padding:35px;
border-radius:20px;
background:rgba(255,255,255,0.05);
backdrop-filter:blur(18px);
border:1px solid rgba(255,255,255,0.1);
box-shadow:0 20px 50px rgba(0,0,0,0.6);
text-align:center;
}

/* Success Icon */
.icon{
width:70px;
height:70px;
margin:0 auto 15px;
border-radius:50%;
display:flex;
align-items:center;
justify-content:center;
background:linear-gradient(135deg,#22c55e,#4ade80);
font-size:30px;
font-weight:bold;
}

/* Heading */
h2{
margin-bottom:10px;
font-weight:600;
}

/* Subtext */
.sub{
color:#94a3b8;
font-size:14px;
margin-bottom:25px;
}

/* Info Rows */
.row{
display:flex;
justify-content:space-between;
padding:12px 15px;
border-radius:10px;
background:rgba(255,255,255,0.05);
margin-bottom:10px;
}

.label{
color:#94a3b8;
}

.value{
font-weight:500;
}

/* Button */
a{
display:block;
margin-top:20px;
padding:13px;
border-radius:12px;
text-decoration:none;
background:linear-gradient(135deg,#6366f1,#22c55e);
color:white;
font-weight:500;
transition:0.25s;
}

a:hover{
transform:translateY(-2px);
box-shadow:0 10px 20px rgba(0,0,0,0.4);
}

a:active{
transform:scale(0.97);
}

</style>

</head>

<body>

<div class="container">

<div class="icon">✓</div>

<h2>Profile Created</h2>
<p class="sub">Your details have been successfully submitted</p>

<div class="row">
<span class="label">Name</span>
<span class="value">${name}</span>
</div>

<div class="row">
<span class="label">Branch</span>
<span class="value">${branch}</span>
</div>

<div class="row">
<span class="label">Year</span>
<span class="value">${year}</span>
</div>

<a href="/">Back to Form</a>

</div>

</body>
</html>
`)
})

app.listen(3000 , () => {
    console.log("Server running at http://localhost:3000")
})
