const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');

// Create connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'sara123joan',
    database: 'digital_library',
    multipleStatements: true // Enable multiple statements
});

// Connect to database
db.connect((err) => {
    if (err) {
        console.error('Error connecting to database:', err);
        return;
    }
    console.log('Connected to database');

    // Read SQL file
    const sqlFile = path.join(__dirname, 'update_books.sql');
    const sql = fs.readFileSync(sqlFile, 'utf8');

    // Execute SQL statements
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error executing SQL:', err);
        } else {
            console.log('Books updated successfully');
        }
        db.end(); // Close connection
    });
});
