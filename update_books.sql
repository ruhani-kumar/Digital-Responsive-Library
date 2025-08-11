-- Fiction Books
INSERT IGNORE INTO books (title, author, description, category, pdf_path) VALUES
('Pride and Prejudice', 'Jane Austen', 'A classic novel of manners', 'Fiction', 'pride-and-prejudice.pfd.pdf'),
('The Book Thief', 'Markus Zusak', 'A story set in Nazi Germany', 'Fiction', 'the_book_thief.pdf'),
('The Great Gatsby', 'F. Scott Fitzgerald', 'A story of the Jazz Age', 'Fiction', 'the_great_gatsby.pdf'),
('Jane Eyre', 'Charlotte Bronte', 'A Gothic romance', 'Fiction', 'jane_eyre.pdf'),
('The Kite Runner', 'Khaled Hosseini', 'A story of redemption', 'Fiction', 'the_kite_runner.pdf'),
('Crime and Punishment', 'Fyodor Dostoevsky', 'A psychological thriller', 'Fiction', 'crime and punishment.pdf');

-- Mystery Books
INSERT IGNORE INTO books (title, author, description, category, pdf_path) VALUES
('Gone Girl', 'Gillian Flynn', 'A modern thriller', 'Mystery', 'gone girl.pdf'),
('The Girl on the Train', 'Paula Hawkins', 'A psychological thriller', 'Mystery', 'gorl on the train.pdf'),
('Behind Her Eyes', 'Sarah Pinborough', 'A supernatural thriller', 'Mystery', 'behind her eyes.pdf'),
('The Silent Patient', 'Alex Michaelides', 'A psychological mystery', 'Mystery', 'silent patient.pdf'),
('The Guest List', 'Lucy Foley', 'A wedding mystery', 'Mystery', 'guest list.pdf'),
('Rebecca', 'Daphne du Maurier', 'A Gothic mystery', 'Mystery', 'rebecca.pdf');

-- Science Fiction Books
INSERT IGNORE INTO books (title, author, description, category, pdf_path) VALUES
('Dune', 'Frank Herbert', 'A science fiction epic', 'Science Fiction', 'dune.pdf'),
('The Martian', 'Andy Weir', 'A story of survival on Mars', 'Science Fiction', 'martian.pdf'),
('Ender''s Game', 'Orson Scott Card', 'A military science fiction novel', 'Science Fiction', 'enders_game.pdf'),
('1984', 'George Orwell', 'A dystopian classic', 'Science Fiction', '1984.pdf'),
('Ready Player One', 'Ernest Cline', 'A virtual reality adventure', 'Science Fiction', 'playerone.pdf'),
('Dark Matter', 'Blake Crouch', 'A quantum physics thriller', 'Science Fiction', 'darkmatter.pdf');

-- Non-Fiction Books
INSERT IGNORE INTO books (title, author, description, category, pdf_path) VALUES
('Atomic Habits', 'James Clear', 'A guide to building good habits', 'Non-Fiction', 'Atomic-habits.pdf'),
('Rich Dad Poor Dad', 'Robert Kiyosaki', 'A book about financial education', 'Non-Fiction', '_OceanofPDF.com_Rich_Dad_Poor_Dad_-_Robert_T_Kiyosaki.pdf'),
('Think and Grow Rich', 'Napoleon Hill', 'A personal development classic', 'Non-Fiction', '_OceanofPDF.com_THINK_AND_GROW_RICH_-_Napoleon_Hill.pdf'),
('The Psychology of Money', 'Morgan Housel', 'Timeless lessons on wealth', 'Non-Fiction', '_OceanofPDF.com_The_psychology_of_money_-_Morgan_housel.pdf'),
('Think Like a Monk', 'Jay Shetty', 'Train your mind for peace', 'Non-Fiction', '_OceanofPDF.com_Think_Like_a_Monk_-_Jay_Shetty.pdf'),
('The Mountain Is You', 'Brianna Wiest', 'Self-sabotage and self-discovery', 'Non-Fiction', 'the_mountain_is_you.pdf'),
('7 Habits of Highly Effective People', 'Stephen Covey', 'Personal development guide', 'Non-Fiction', '7_habits.pdf'),
('The Secret', 'Rhonda Byrne', 'Law of attraction', 'Non-Fiction', 'Thesecret.pdf');
