const express = require('express');
const app = express();
app.use(express.json());

// Sample book data with 20 books
let books = [
    { isbn: '10001', title: 'Learn JavaScript', author: 'John Doe', review: 'Amazing book!' },
    { isbn: '10002', title: 'Mastering Node.js', author: 'Jane Smith', review: 'Very helpful' },
    { isbn: '10003', title: 'Python for Beginners', author: 'Alice Johnson', review: '' },
    { isbn: '10004', title: 'Advanced Python', author: 'Bob Brown', review: '' },
    { isbn: '10005', title: 'Data Structures', author: 'Charlie Davis', review: 'Great explanations' },
    { isbn: '10006', title: 'Algorithms Unlocked', author: 'Diana Evans', review: '' },
    { isbn: '10007', title: 'HTML & CSS Design', author: 'Eve White', review: '' },
    { isbn: '10008', title: 'React Basics', author: 'Frank Green', review: 'Useful for beginners' },
    { isbn: '10009', title: 'Vue.js Essentials', author: 'Grace Hall', review: '' },
    { isbn: '10010', title: 'Angular in Action', author: 'Hank King', review: '' },
    { isbn: '10011', title: 'Machine Learning 101', author: 'Ian Lee', review: '' },
    { isbn: '10012', title: 'Deep Learning Guide', author: 'Jane Smith', review: '' },
    { isbn: '10013', title: 'Database Fundamentals', author: 'Kyle Martin', review: '' },
    { isbn: '10014', title: 'SQL Essentials', author: 'Laura Nelson', review: '' },
    { isbn: '10015', title: 'NoSQL Explained', author: 'Mike Owen', review: '' },
    { isbn: '10016', title: 'Docker Basics', author: 'Nina Parker', review: '' },
    { isbn: '10017', title: 'Kubernetes for Devs', author: 'Oscar Quinn', review: '' },
    { isbn: '10018', title: 'Cloud Computing', author: 'Patricia Roberts', review: '' },
    { isbn: '10019', title: 'Cybersecurity Basics', author: 'Quinn Stewart', review: '' },
    { isbn: '10020', title: 'Ethical Hacking', author: 'Rachel Turner', review: '' }
];

// --- Endpoints ---

// Get all books
app.get('/books', (req, res) => {
    const { author, title } = req.query;
    let result = books;

    if (author) {
        result = result.filter(b => b.author.toLowerCase().includes(author.toLowerCase()));
    }
    if (title) {
        result = result.filter(b => b.title.toLowerCase().includes(title.toLowerCase()));
    }
    res.json(result);
});

// Get book by ISBN
app.get('/books/:isbn', (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);
    if (book) res.json(book);
    else res.status(404).send('Book not found');
});

// Get book reviews
app.get('/books/:isbn/reviews', (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);
    if (book) res.json({ isbn: book.isbn, review: book.review });
    else res.status(404).send('Book not found');
});

// Add or modify review
app.put('/books/:isbn/review', (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);
    if (book) {
        book.review = req.body.review;
        res.json({ message: 'Review updated', book });
    } else res.status(404).send('Book not found');
});

// Delete review
app.delete('/books/:isbn/review', (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);
    if (book) {
        book.review = '';
        res.json({ message: 'Review deleted', book });
    } else res.status(404).send('Book not found');
});

// User registration/login (dummy)
let users = [];
app.post('/register', (req, res) => {
    const { username, password } = req.body;
    users.push({ username, password });
    res.json({ message: 'User registered successfully' });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if (user) res.json({ message: 'Login successful', token: 'exampletoken' });
    else res.status(401).send('Invalid credentials');
});

// Start server
app.listen(5000, () => console.log('Server running on http://localhost:5000'));
