const express = requre('express');
const app = express();

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.get('/tacos', (req, res) => {
    res.send("GET /tacos response")
})

app.post('/tacos', (req, res) => {
    // console.log(req.body)
    res.send("POST /tacos response")
    const {meat, qty } = req.body;
    res.send(`OK, here are your ${qty} ${meat}`)
})

app.listen(3000, () => {
    console.log("ON PORT 3000!")
})

