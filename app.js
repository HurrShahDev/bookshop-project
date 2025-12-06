const axios = require('axios');

// Base URL
const BASE_URL = 'http://localhost:5000';

// Sample token for authenticated tasks
const TOKEN = 'exampletoken';

// --- Task 1: Get all books ---
async function getAllBooks() {
    try {
        const res = await axios.get(`${BASE_URL}/books`);
        console.log('Task 1 - All Books:', res.data);
    } catch (err) { console.error(err.message); }
}

// --- Task 2: Get book by ISBN ---
async function getBookByISBN(isbn) {
    try {
        const res = await axios.get(`${BASE_URL}/books/${isbn}`);
        console.log('Task 2 - Book by ISBN:', res.data);
    } catch (err) { console.error(err.message); }
}

// --- Task 3: Get books by Author ---
async function getBooksByAuthor(author) {
    try {
        const res = await axios.get(`${BASE_URL}/books?author=${author}`);
        console.log('Task 3 - Books by Author:', res.data);
    } catch (err) { console.error(err.message); }
}

// --- Task 4: Get books by Title ---
async function getBooksByTitle(title) {
    try {
        const res = await axios.get(`${BASE_URL}/books?title=${title}`);
        console.log('Task 4 - Books by Title:', res.data);
    } catch (err) { console.error(err.message); }
}

// --- Task 5: Get book review ---
async function getBookReview(isbn) {
    try {
        const res = await axios.get(`${BASE_URL}/books/${isbn}/reviews`);
        console.log('Task 5 - Book Review:', res.data);
    } catch (err) { console.error(err.message); }
}

// --- Task 6: Register New User ---
async function registerUser(username, password) {
    try {
        const res = await axios.post(`${BASE_URL}/register`, { username, password });
        console.log('Task 6 - Register User:', res.data);
    } catch (err) { console.error(err.message); }
}

// --- Task 7: Login as Registered User ---
async function loginUser(username, password) {
    try {
        const res = await axios.post(`${BASE_URL}/login`, { username, password });
        console.log('Task 7 - Login:', res.data);
    } catch (err) { console.error(err.message); }
}

// --- Task 8: Add/Modify Book Review ---
async function addReview(isbn, review) {
    try {
        const res = await axios.put(`${BASE_URL}/books/${isbn}/review`,
            { review },
            { headers: { Authorization: `Bearer ${TOKEN}` } }
        );
        console.log('Task 8 - Add Review:', res.data);
    } catch (err) { console.error(err.message); }
}

// --- Task 9: Delete Book Review ---
async function deleteReview(isbn) {
    try {
        const res = await axios.delete(`${BASE_URL}/books/${isbn}/review`,
            { headers: { Authorization: `Bearer ${TOKEN}` } }
        );
        console.log('Task 9 - Delete Review:', res.data);
    } catch (err) { console.error(err.message); }
}

// --- Task 10: Get all books using async callback ---
async function getAllBooksAsyncCallback(callback) {
    try {
        const res = await axios.get(`${BASE_URL}/books`);
        callback(res.data);
    } catch (err) { console.error(err.message); }
}

// --- Task 11: Get book by ISBN using Promise ---
function getBookByISBNPromise(isbn) {
    axios.get(`${BASE_URL}/books/${isbn}`)
        .then(res => console.log('Task 11 - ISBN Promise:', res.data))
        .catch(err => console.error(err.message));
}

// --- Task 12: Get books by Author using Promise ---
function getBooksByAuthorPromise(author) {
    axios.get(`${BASE_URL}/books?author=${author}`)
        .then(res => console.log('Task 12 - Author Promise:', res.data))
        .catch(err => console.error(err.message));
}

// --- Task 13: Get books by Title using Promise ---
function getBooksByTitlePromise(title) {
    axios.get(`${BASE_URL}/books?title=${title}`)
        .then(res => console.log('Task 13 - Title Promise:', res.data))
        .catch(err => console.error(err.message));
}

// --- Example Calls ---
getAllBooks();
getBookByISBN('10001');
getBooksByAuthor('Jane Smith');
getBooksByTitle('Learn JavaScript');
getBookReview('10001');
registerUser('testuser', 'password123');
loginUser('testuser', 'password123');
addReview('10001', 'Fantastic book!');
deleteReview('10001');
getAllBooksAsyncCallback(data => console.log('Task 10 - Callback:', data));
getBookByISBNPromise('10001');
getBooksByAuthorPromise('Jane Smith');
getBooksByTitlePromise('Learn JavaScript');
