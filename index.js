import express from "express"
const app = express();

app.set('view engine', 'pug');
app.set('views', './views'); // optional; this is the default

app.get('/', (req, res) => {
    res.render('index', { title: 'Hey', message: 'Hello there!' });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));