const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'sara123joan',
    database: 'digital_library'
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to database:', err);
        return;
    }
    console.log('Connected to database');

    // Check books by category
    const categories = ['Fiction', 'Non-Fiction', 'Science Fiction', 'Mystery'];
    
    categories.forEach(category => {
        db.query('SELECT COUNT(*) as count FROM books WHERE category = ?', [category], (err, results) => {
            if (err) {
                console.error(`Error checking ${category} books:`, err);
                return;
            }
            console.log(`${category} books count:`, results[0].count);
        });
    });

    // Check a few specific books
    const sampleBooks = ['The Book Thief', 'Atomic Habits', 'Dune', 'Gone Girl'];
    
    sampleBooks.forEach(title => {
        db.query('SELECT * FROM books WHERE title = ?', [title], (err, results) => {
            if (err) {
                console.error(`Error checking book ${title}:`, err);
                return;
            }
            if (results.length > 0) {
                console.log(`Book "${title}" found with PDF: ${results[0].pdf_path}`);
            } else {
                console.log(`Book "${title}" not found`);
            }
        });
    });

    // Close connection after 2 seconds to allow queries to complete
    setTimeout(() => {
        db.end();
        console.log('Database connection closed');
    }, 2000);
});
