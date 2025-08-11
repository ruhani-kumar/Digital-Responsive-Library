# Digital_Library
# Digital Library Management System

A modern web-based library management system that allows users to browse, search, and manage digital books across various genres.


## Features

[You will have to download to pictures and books yourself. Check the naming in the code]
### User Management
- **Authentication System**: Secure login/signup with password encryption
- **User Dashboard**: Personalized dashboard showing borrowed books and reading history
- **Profile Management**: Users can update their profile information

### Book Management
- **Advanced Catalog**: Browse books by multiple genres (Fiction, Non-Fiction, Mystery, Sci-Fi)
- **Book Details**: View comprehensive information including cover images, descriptions, and file formats
- **PDF Support**: Direct access to PDF format books
- **Search Functionality**: Search books by title, author, or genre
- **Genre Categories**:
  - Fiction: Classic and contemporary novels
  - Non-Fiction: Self-help, biographies, and educational books
  - Mystery: Thriller and detective novels
  - Science Fiction: Sci-fi and fantasy books

### Interface Features
- **Responsive Design**: Mobile-first approach for all screen sizes
- **Modern UI**: Clean and intuitive user interface with CSS animations
- **Image Optimization**: Support for multiple image formats (jpg, webp, avif) for faster loading
- **Navigation**: Easy-to-use menu system with breadcrumb navigation

### Administrative Features
- **Book Management Panel**: Add, update, or remove books from the catalog
- **User Management**: Monitor user activities and manage permissions
- **Contact Form**: Built-in system for user feedback and support

## Tech Stack

### Frontend
- **HTML5**: Semantic markup for better accessibility
- **CSS3**: Modern styling with Flexbox and Grid layouts
- **JavaScript**: ES6+ features for interactive functionality
- **Image Formats**: Support for jpg, jpeg, webp, avif formats

### Backend
- **Node.js**: Server-side JavaScript runtime
- **Express.js**: Web application framework
- **SQL Database**: Structured data storage for books and user information
- **Authentication**: Session-based user authentication
- **File System**: Organized storage for digital books and assets

### Development Tools
- **npm**: Package management
- **Git**: Version control
- **Environment Variables**: Configuration management via .env
- **SQL Scripts**: Database initialization and updates

## Project Structure

```
├── Frontend
│   ├── HTML Files
│   │   ├── main.html          # Main landing page
│   │   ├── login.html         # User authentication
│   │   ├── signup.html        # New user registration
│   │   ├── dashboard.html     # User dashboard
│   │   ├── catalog.html       # Book catalog
│   │   ├── about.html         # About page
│   │   └── contact.html       # Contact form
│   │
│   ├── CSS Files
│   │   ├── styles.css         # Global styles
│   │   ├── catalog.css        # Catalog page styles
│   │   ├── about.css          # About page styles
│   │   ├── contact.css        # Contact page styles
│   │   ├── fiction.css        # Fiction section styles
│   │   └── genre.css          # Genre-specific styles
│   │
│   └── JavaScript Files
│       ├── check_books.js     # Book validation
│       └── update_database.js  # Database operations
│
├── Backend
│   ├── server.js              # Main server file
│   ├── config/                # Configuration files
│   └── public/               # Static assets
│
├── Database
│   ├── DATABASE_SCHEMA.md     # Database structure
│   ├── update_books.sql       # SQL initialization
│   └── query/                # SQL queries
│
├── Books
│   ├── Fiction/              # Fiction books (PDF)
│   ├── Non-Fiction/          # Non-fiction books (PDF)
│   ├── Mystery/              # Mystery books (PDF)
│   └── Science-Fiction/      # Sci-fi books (PDF)
│
└── Assets
    ├── Images
    │   ├── Book Covers/      # Book cover images
    │   └── UI Elements/      # Interface images
    └── Documentation/        # Project documentation
```

## Installation

1. **System Requirements**
   - Node.js (v14 or higher)
   - npm (v6 or higher)
   - SQL database server

2. **Setup Steps**
   ```bash
   # Clone the repository
   git clone [your-repo-url]
   cd [project-directory]

   # Install dependencies
   npm install

   # Configure environment
   cp .env.example .env
   # Edit .env with your database credentials and other settings

   # Initialize database
   mysql -u [username] -p [database_name] < update_books.sql

   # Start the application
   npm start
   ```

3. **Environment Configuration**
   Edit `.env` file with the following:
   ```
   DB_HOST=localhost
   DB_USER=your_username
   DB_PASS=your_password
   DB_NAME=library_db
   PORT=3000
   ```

4. **Verify Installation**
   - Access `http://localhost:3000` in your browser
   - Test login functionality
   - Verify database connectivity
   - Check if book files are accessible

## Usage

### For Readers

1. **Getting Started**
   - Register a new account or login
   - Browse the catalog by genre
   - Use search functionality to find specific books
   - Click on book covers for detailed information

2. **Reading Books**
   - Access PDF books directly through the browser
   - Download books for offline reading
   - Track reading progress in dashboard
   - Add books to favorites

3. **Managing Your Account**
   - Update profile information
   - View reading history
   - Manage favorite books
   - Contact support if needed

### For Administrators

1. **Book Management**
   - Add new books to the catalog
   - Update book information
   - Remove outdated entries
   - Manage book categories

2. **User Management**
   - Monitor user activities
   - Handle user permissions
   - Review user feedback
   - Generate usage reports

3. **System Maintenance**
   - Monitor server status
   - Backup database regularly
   - Update book metadata
   - Manage storage space

## Troubleshooting

### Common Issues and Solutions

1. **Installation Problems**
   ```bash
   Error: Module not found
   Solution: Run 'npm install' again and check package.json
   ```

   ```bash
   Error: ENOENT: no such file or directory
   Solution: Check if all required directories exist and have proper permissions
   ```

2. **Database Connection Issues**
   ```bash
   Error: Cannot connect to database
   Solution: 
   - Verify database credentials in .env
   - Check if database server is running
   - Ensure database name is correct
   ```

3. **File Access Problems**
   ```bash
   Error: Cannot access PDF files
   Solution:
   - Check file permissions
   - Verify file paths in configuration
   - Ensure files are not corrupted
   ```

4. **Login Issues**
   - Clear browser cache and cookies
   - Reset password if necessary
   - Check for correct email format
   - Verify database connection

5. **Performance Issues**
   - Optimize image sizes
   - Check server resources
   - Monitor database queries
   - Clear temporary files

### Debug Mode

To run the application in debug mode:
```bash
# Set debug environment
export DEBUG=library:*

# Run with debugging
npm run debug
```

### Logging

Logs are stored in the following locations:
- Application logs: `/logs/app.log`
- Error logs: `/logs/error.log`
- Access logs: `/logs/access.log`

### Support

If you encounter any issues:
1. Check the troubleshooting guide above
2. Review logs for error messages
3. Search existing GitHub issues
4. Contact support through the contact form
5. Open a new GitHub issue with detailed information

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

---
Created and maintained by Joan Sara
