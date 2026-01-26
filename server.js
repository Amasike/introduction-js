require('dotenv').config();

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.get('/', (req, res) => res.send('My week 2 API!'));

app.post('/user', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Missing fields' });

    res.status(201).json({ message: `Hello, ${name}` });
});

app.get('/user/:id', (req, res) => {
    res.json({ id: req.params.id, name: 'sample user' });
});

app.use(express.static(path.join(__dirname, 'Public')));

/*I already tested this static page at the home route as instructed and it works. 
I just think I should leave it in the assignment at the '/web-page route'*/
app.get('/web-page', (req, res) => {
    res.sendFile(path.join(__dirname, 'Public', 'index.html'));
});

app.use((req, res, next) => {
    console.log(`The method used was "${req.method}", the URL was "${req.url}" and it was carried out on ${new Date()} using 
    "${req.protocol}" protocol.`);
    next();
})

app.get('/protected', (req, res) => {
    res.send('This log action was successful!')
})
app.listen(3000, () => console.log(`API live on port ${PORT}`));