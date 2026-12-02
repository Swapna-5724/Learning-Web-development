const express = require('express');
const app = express();
const path = require('path');
const redditData = require('./data.json');

app.use(express.static(path.join(__dirname, 'public')))
// app.use(express.static('public'))

// Public folder structure
//  /css
//  /js
//  /imgs

app.set('view engine', 'ejs');
app.set('view', path.join(__dirname, '/views'))

app.get('/', (req, res) => {
    res.render('home')
})

app.get('/cats', (req, res) => {
    const cats = [
        'Blue', 'Rocket', 'Monty', 'Stephanie', 'Winston'
    ]
    res.render('cats', { cats })
})

app.get('/r/:subreddit', (req, res) => {
    const { subreddit } = req.params;
    const data = redditData[subreddit];
    if(data) {
        res.render('subreddit', { ...data });
    } else {
        res.render('notfound', { subreddit })       // create notfound.ejs
    }
    // console.log(data)
    // res.render('subreddit', { subreddit });
    res.render('subreddit', { ...data });
})

app.get('/rand', (req, res) => {
    const num = Math.floor(Math.random() * 10)
    res.render('random', { num })
})

app.listen(3000, () => {
    console.log("LISTENING ON PORT 3000")
})
