# Digital Library Database Schema

This document outlines the database schema for the Digital Library application.

## Database Name: `digital_library`

### Tables

#### 1. Users Table
Stores user account information.
```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 2. Books Table
Stores information about available books.
```sql
CREATE TABLE books (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    pdf_path VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 3. User_Books Table
Tracks the relationship between users and books, including reading status and reviews.
```sql
CREATE TABLE user_books (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    book_id INT,
    status ENUM('want_to_read', 'reading', 'completed') DEFAULT 'want_to_read',
    rating INT,
    review TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (book_id) REFERENCES books(id)
);
```

### Relationships
- Each user can have multiple books in their library
- Each book can be in multiple users' libraries
- The `user_books` table implements a many-to-many relationship between users and books

### Key Features
- User authentication and account management
- Book categorization and metadata storage
- Reading progress tracking
- Rating and review system
- Timestamps for all records
