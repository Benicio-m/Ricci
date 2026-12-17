import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Tell Express to use Pug and where the templates live
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Serve static assets (CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Parse form bodies
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.render('index', { title: 'Home', message: 'Hello from Pug!' });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});