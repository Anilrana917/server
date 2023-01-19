// import
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

require('dotenv').config();

const cors = require('cors');

const app = express();
const port = process.env.PORT || 5000;


// middelwares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('uploads'));

// database connections

mongoose.connect(process.env.DB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    // useFindAndModify: true,
    // useCreateIndex: true
})
.then(() => console.log('Connected to the database!'))
.catch(err => console.log(err));

// Routes prefix
app.use("/api/post", require('./routes/routes'))

// start server 

app.listen(port, ()=> console.log(`Server started at http://localhost:${port}`));


console.log(process.env.NODE_ENV === 'production' , 'process.env.NODE_ENV ');

if (process.env.NODE_ENV === 'production') {
    app.use(express.static(__dirname+'/dist/'));
    app.get('*', (req, res)=>{
        res.send(__dirname + "/dist/index.html");
    })
}


