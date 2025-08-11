const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const session = require('express-session');
const bcrypt = require('bcrypt');
const cors = require('cors');
const path = require('path');
const fs = require('fs'); // added fs module

const app = express();
const PORT = 3000;

// Enable CORS
app.use(cors());

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Session middleware
app.use(session({
    secret: 'your-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: false,
        maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
    }
}));

// Serve static files with authentication middleware
app.use((req, res, next) => {
    // Allow access to login and signup pages without authentication
    if (req.path === '/login.html' || 
        req.path === '/signup.html' || 
        req.path === '/login' || 
        req.path === '/signup' ||
        req.path.endsWith('.css') || 
        req.path.endsWith('.js')) {
        return next();
    }
    
    // Check if user is authenticated
    if (!req.session.userId) {
        return res.redirect('/login.html');
    }
    next();
});

// Serve static files
app.use(express.static(__dirname));
app.use('/public', express.static(path.join(__dirname, 'public')));

// MySQL Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'sara123joan',
    database: 'digital_library'
});

// Connect to MySQL and create database if it doesn't exist
db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        if (err.code === 'ER_BAD_DB_ERROR') {
            // If database doesn't exist, create it
            const tempDb = mysql.createConnection({
                host: 'localhost',
                user: 'root',
                password: 'sara123joan'
            });
            
            tempDb.connect(tempErr => {
                if (tempErr) {
                    console.error('Error connecting to MySQL for database creation:', tempErr);
                    return;
                }
                
                tempDb.query('CREATE DATABASE IF NOT EXISTS digital_library', (createErr) => {
                    if (createErr) {
                        console.error('Error creating database:', createErr);
                        return;
                    }
                    console.log('Database created successfully');
                    
                    // Reconnect to the newly created database
                    db.connect((reconnectErr) => {
                        if (reconnectErr) {
                            console.error('Error reconnecting to database:', reconnectErr);
                            return;
                        }
                        console.log('Connected to digital_library database');
                        createTables();
                    });
                });
            });
        }
        return;
    }
    console.log('Connected to MySQL database');
    createTables();
});

// Function to drop and create tables
function dropAndCreateTables() {
    console.log('Starting to drop tables...');
    
    db.query('DROP TABLE IF EXISTS purchases', (err) => {
        if (err) {
            console.error('Error dropping purchases table:', err);
            return;
        }
        console.log('Dropped purchases table');
        
        db.query('DROP TABLE IF EXISTS user_books', (err) => {
            if (err) {
                console.error('Error dropping user_books table:', err);
                return;
            }
            console.log('Dropped user_books table');
            
            db.query('DROP TABLE IF EXISTS books', (err) => {
                if (err) {
                    console.error('Error dropping books table:', err);
                    return;
                }
                console.log('Dropped books table');
                
                db.query('DROP TABLE IF EXISTS users', (err) => {
                    if (err) {
                        console.error('Error dropping users table:', err);
                        return;
                    }
                    console.log('Dropped users table');
                    createTables();
                });
            });
        });
    });
}

// Function to create tables
function createTables() {
    // Check if tables exist first
    db.query(`
        SELECT COUNT(*) as count 
        FROM information_schema.tables 
        WHERE table_schema = 'digital_library' 
        AND table_name IN ('users', 'books', 'user_books')
    `, (err, results) => {
        if (err) {
            console.error('Error checking tables:', err);
            return;
        }

        if (results[0].count === 3) {
            console.log('Tables already exist, skipping creation');
            return;
        }

        // Create users table
        const createUsersTable = `
            CREATE TABLE IF NOT EXISTS users (
                id INT PRIMARY KEY AUTO_INCREMENT,
                username VARCHAR(255) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;

        // Create books table
        const createBooksTable = `
            CREATE TABLE IF NOT EXISTS books (
                id INT PRIMARY KEY AUTO_INCREMENT,
                title VARCHAR(255) NOT NULL,
                author VARCHAR(255) NOT NULL,
                description TEXT,
                category VARCHAR(50) NOT NULL,
                pdf_path VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;

        // Create user_books table for tracking user's book status
        const createUserBooksTable = `
            CREATE TABLE IF NOT EXISTS user_books (
                id INT PRIMARY KEY AUTO_INCREMENT,
                user_id INT,
                book_id INT,
                status ENUM('want_to_read', 'reading', 'completed') DEFAULT 'want_to_read',
                rating INT,
                review TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id),
                FOREIGN KEY (book_id) REFERENCES books(id)
            )
        `;

        // Execute table creation queries
        db.query(createUsersTable, (err) => {
            if (err) {
                console.error('Error creating users table:', err);
                return;
            }
            console.log('Users table created or already exists');

            db.query(createBooksTable, (err) => {
                if (err) {
                    console.error('Error creating books table:', err);
                    return;
                }
                console.log('Books table created or already exists');

                db.query(createUserBooksTable, (err) => {
                    if (err) {
                        console.error('Error creating user_books table:', err);
                        return;
                    }
                    console.log('User_books table created or already exists');
                    
                    // Insert initial books after tables are created
                    insertInitialBooks();
                });
            });
        });
    });
}

// Function to insert initial books
function insertInitialBooks() {
    const books = [
        // Fiction Books (101-120)
        {
            id: 101,
            title: 'Jane Eyre',
            author: 'Charlotte Brontë',
            description: 'A novel about a young orphaned girl who overcomes hardships to find love and independence.',
            category: 'fiction',
            pdf_path: 'jane_eyre.pdf'
        },
        {
            id: 102,
            title: 'Pride and Prejudice',
            author: 'Jane Austen',
            description: 'A romantic novel that critiques the British landed gentry at the end of the 18th century.',
            category: 'fiction',
            pdf_path: 'pride-and-prejudice.pfd.pdf'
        },
        {
            id: 103,
            title: 'The Kite Runner',
            author: 'Khaled Hosseini',
            description: 'A story of friendship and redemption set against the backdrop of a changing Afghanistan.',
            category: 'fiction',
            pdf_path: 'the_kite_runner.pdf'
        },
        {
            id: 104,
            title: 'The Book Thief',
            author: 'Markus Zusak',
            description: 'A tale narrated by Death about a young girl who finds solace in stealing books during WWII.',
            category: 'fiction',
            pdf_path: 'the_book_thief.pdf'
        },
        {
            id: 105,
            title: 'The Great Gatsby',
            author: 'F. Scott Fitzgerald',
            description: 'A critique of the American Dream through the story of Jay Gatsby and his unrequited love for Daisy Buchanan.',
            category: 'fiction',
            pdf_path: 'the_great_gatsby.pdf'
        },
        {
            id: 106,
            title: 'The Hate U Give',
            author: 'Angie Thomas',
            description: 'A powerful story about a young girl who witnesses police violence and struggles with her identity.',
            category: 'fiction',
            pdf_path: 'The hate U give.pdf'
        },
        {
            id: 107,
            title: 'Beneath a Scarlet Sky',
            author: 'Mark Sullivan',
            description: 'A historical novel based on the true story of a young man who becomes a spy for the Allies in WWII.',
            category: 'fiction',
            pdf_path: '_OceanofPDF.com_Beneath_a_Scarlet_Sky_-_Mark_Sullivan.pdf'
        },
        {
            id: 108,
            title: 'To Kill a Mockingbird',
            author: 'Harper Lee',
            description: 'A novel about the serious issues of rape and racial inequality narrated by a young girl in the South.',
            category: 'fiction',
            pdf_path: '_OceanofPDF.com_To_Kill_a_Mockingbird_-_Harper_Lee.pdf'
        },
        {
            id: 109,
            title: 'All the Light We Cannot See',
            author: 'Anthony Doerr',
            description: 'A beautifully woven tale of a blind French girl and a German soldier during WWII.',
            category: 'fiction',
            pdf_path: '_OceanofPDF.com_All_the_Light_We_Cannot_See_-_Anthony_Doerr.pdf'
        },
        {
            id: 110,
            title: 'A Man Called Ove',
            author: 'Fredrik Backman',
            description: 'A heartwarming story about a grumpy yet lovable man whose life changes when new neighbors move in.',
            category: 'fiction',
            pdf_path: '_OceanofPDF.com_A_Man_Called_Ove_-_Fredrik_Backman.pdf'
        },
        {
            id: 111,
            title: 'The Nightingale',
            author: 'Kristin Hannah',
            description: 'A tale of two sisters in France during WWII and their struggle for survival and resistance.',
            category: 'fiction',
            pdf_path: '_OceanofPDF.com_The_Nightingale_-_Kristin_Hannah.pdf'
        },
        {
            id: 112,
            title: 'The Goldfinch',
            author: 'Donna Tartt',
            description: 'A coming-of-age story about a boy who survives a terrorist attack and steals a famous painting.',
            category: 'fiction',
            pdf_path: '_OceanofPDF.com_The_Goldfinch_-_Donna_Tartt.pdf'
        },
        // Non-Fiction Books (201-220)
        {
            id: 201,
            title: 'Atomic Habits',
            author: 'James Clear',
            description: 'A guide to building good habits and breaking bad ones using proven scientific methods.',
            category: 'non-fiction',
            pdf_path: 'atomic-habits.pdf'
        },
        {
            id: 202,
            title: 'The Mountain Is You',
            author: 'Brianna Wiest',
            description: 'A book about self-sabotage and how to overcome it to reach your full potential.',
            category: 'non-fiction',
            pdf_path: 'the_mountain_is_you.pdf'
        },
        {
            id: 203,
            title: 'The 7 Habits of Highly Effective People',
            author: 'Stephen R. Covey',
            description: 'A framework for personal and professional effectiveness.',
            category: 'non-fiction',
            pdf_path: '7_habits.pdf'
        },
        {
            id: 204,
            title: 'The Art of Being Alone',
            author: 'Lane Moore',
            description: 'Exploring the beauty of solitude and self-discovery.',
            category: 'non-fiction',
            pdf_path: 'the_art_of_being_alone.pdf'
        },
        {
            id: 205,
            title: 'The Secret',
            author: 'Rhonda Byrne',
            description: 'A book about the law of attraction and positive thinking.',
            category: 'non-fiction',
            pdf_path: 'the_secret.pdf'
        }
    ];

    // Check if books already exist
    db.query('SELECT COUNT(*) as count FROM books', (err, results) => {
        if (err) {
            console.error('Error checking books count:', err);
            return;
        }

        if (results[0].count > 0) {
            console.log('Books already exist in database, skipping insertion');
            return;
        }

        // Insert books with their specific IDs
        const insertPromises = books.map(book => {
            return new Promise((resolve, reject) => {
                const query = 'INSERT INTO books (id, title, author, description, category, pdf_path) VALUES (?, ?, ?, ?, ?, ?)';
                db.query(query, [book.id, book.title, book.author, book.description, book.category, book.pdf_path], (err) => {
                    if (err) {
                        console.error('Error inserting book:', err);
                        reject(err);
                    } else {
                        resolve();
                    }
                });
            });
        });

        Promise.all(insertPromises)
            .then(() => {
                console.log('All books inserted successfully');
            })
            .catch(err => {
                console.error('Error inserting books:', err);
            });
    });
}

// Middleware to check if user is authenticated
function isAuthenticated(req, res, next) {
    if (req.session.userId) {
        next();
    } else {
        res.status(401).json({ error: 'Not authenticated' });
    }
}

// Routes
app.get('/', (req, res) => {
    if (!req.session.userId) {
        res.redirect('/login.html');
    } else {
        res.redirect('/main.html');
    }
});

app.get('/dashboard', (req, res) => {
    if (req.session.userId) {
        res.sendFile(path.join(__dirname, 'dashboard.html'));
    } else {
        res.redirect('/login.html');
    }
});

app.get('/dashboard.html', (req, res) => {
    if (req.session.userId) {
        res.sendFile(path.join(__dirname, 'dashboard.html'));
    } else {
        res.redirect('/login.html');
    }
});

app.get('/main.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'main.html'));
});

app.get('/check-auth', (req, res) => {
    res.json({ authenticated: !!req.session.userId });
});

app.get('/styles.css', (req, res) => {
    console.log('Serving styles.css');
    res.sendFile(path.join(__dirname, 'styles.css'));
});

app.post('/signup', async (req, res) => {
    const { username, email, password } = req.body;
    
    if (!username || !password || !email) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        const query = 'INSERT INTO users (username, email, password) VALUES (?, ?, ?)';
        db.query(query, [username, email, hashedPassword], (err, result) => {
            if (err) {
                console.error('Database error:', err);
                return res.status(500).json({ error: 'Database error' });
            }
            
            // Set session
            req.session.userId = result.insertId;
            res.json({ message: 'Signup successful' });
        });
    } catch (err) {
        console.error('Error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    const query = 'SELECT * FROM users WHERE username = ?';
    db.query(query, [username], async (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Error during login' });
        }

        if (results.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const user = results[0];
        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Set session
        req.session.userId = user.id;
        req.session.username = user.username;
        
        req.session.save((err) => {
            if (err) {
                console.error('Session save error:', err);
                return res.status(500).json({ error: 'Error saving session' });
            }
            res.json({ 
                message: 'Login successful',
                userId: user.id,
                redirect: '/dashboard.html'
            });
        });
    });
});

app.post('/logout', (req, res) => {
    req.session.destroy();
    res.json({ message: 'Logged out successfully' });
});

// Book management routes
app.put('/api/user-books/:bookId', (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({ error: 'Not authenticated' });
    }

    const bookId = req.params.bookId;
    const { status, rating, review } = req.body;
    const updates = [];
    const values = [];

    if (status) {
        updates.push('status = ?');
        values.push(status);
    }
    if (rating !== undefined) {
        updates.push('rating = ?');
        values.push(rating);
    }
    if (review !== undefined) {
        updates.push('review = ?');
        values.push(review);
    }

    if (updates.length === 0) {
        return res.status(400).json({ error: 'No updates provided' });
    }

    values.push(req.session.userId, bookId);

    const query = `
        UPDATE user_books 
        SET ${updates.join(', ')} 
        WHERE user_id = ? AND book_id = ?
    `;

    db.query(query, values, (err, result) => {
        if (err) {
            console.error('Error updating book:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Book not found in user library' });
        }
        res.json({ message: 'Book updated successfully' });
    });
});

app.get('/api/books', isAuthenticated, (req, res) => {
    db.query('SELECT * FROM books', (err, results) => {
        if (err) {
            console.error('Error getting books:', err);
            return res.status(500).json({ error: 'Failed to get books' });
        }
        res.json(results);
    });
});

app.post('/api/add-to-library/:bookId', isAuthenticated, (req, res) => {
    const userId = req.session.userId;
    const bookId = req.params.bookId;
    const status = req.body.status || 'want_to_read';  // Default status if not provided

    // Check if book is already in user's library
    db.query('SELECT * FROM user_books WHERE user_id = ? AND book_id = ?',
        [userId, bookId],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: 'Database error' });
            }

            if (results.length > 0) {
                return res.json({ message: 'Book already in library' });
            }

            // Add book to user's library with status
            db.query('INSERT INTO user_books (user_id, book_id, status) VALUES (?, ?, ?)',
                [userId, bookId, status],
                (err) => {
                    if (err) {
                        return res.status(500).json({ error: 'Failed to add book to library' });
                    }
                    res.json({ message: 'Book added to library successfully' });
                }
            );
        }
    );
});

app.get('/api/user-books', (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({ error: 'Not authenticated' });
    }

    const query = `
        SELECT b.*, ub.status, ub.rating, ub.review
        FROM books b
        JOIN user_books ub ON b.id = ub.book_id
        WHERE ub.user_id = ?
    `;

    db.query(query, [req.session.userId], (err, results) => {
        if (err) {
            console.error('Error fetching user books:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(results);
    });
});

app.get('/api/download-book/:bookId', isAuthenticated, (req, res) => {
    const bookId = req.params.bookId;
    
    db.query('SELECT pdf_path, title FROM books WHERE id = ?',
        [bookId],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: 'Database error' });
            }

            if (results.length === 0) {
                return res.status(404).json({ error: 'Book not found' });
            }

            const book = results[0];
            const filePath = path.join(__dirname, book.pdf_path);

            // Log the file path for debugging
            console.log('Looking for PDF at:', filePath);

            // Check if file exists
            if (!fs.existsSync(filePath)) {
                console.error(`PDF file not found at path: ${filePath}`);
                return res.status(404).json({ error: 'PDF file not found' });
            }

            // Set headers for file download
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `attachment; filename="${book.title}.pdf"`);

            // Stream the file
            const fileStream = fs.createReadStream(filePath);
            fileStream.pipe(res);
        }
    );
});

app.get('/api/books/:genre', (req, res) => {
    const genre = req.params.genre;
    
    db.query('SELECT * FROM books WHERE genre = ?',
        [genre],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: 'Database error' });
            }
            res.json(results);
        }
    );
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Make sure MySQL is running and the database connection is established');
});
