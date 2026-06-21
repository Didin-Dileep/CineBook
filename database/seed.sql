USE cinebook;

INSERT INTO users (full_name, username, email, password_hash, role, bio, avatar_url, email_verified_at) VALUES
('Aarav Menon', 'aaravm', 'aarav@example.com', '$2a$12$7Jgq6.1z9d1z2qv0xVJwK.lJm5g7g3z8B7Jk9mU4C9w8lD3l0v4F2', 'admin', 'Admin and cinephile.', NULL, NOW()),
('Maya Thomas', 'maya_t', 'maya@example.com', '$2a$12$7Jgq6.1z9d1z2qv0xVJwK.lJm5g7g3z8B7Jk9mU4C9w8lD3l0v4F2', 'user', 'Reads, watches, and reviews everything.', NULL, NOW());

INSERT INTO movies (name, description, poster_url, trailer_url, genre, language, release_year, average_rating) VALUES
('Moonlit Echoes', 'A moving drama about memory and belonging.', NULL, NULL, 'Drama', 'English', 2024, 4.80),
('Manjil Vazhikal', 'A layered thriller set in rural Kerala.', NULL, NULL, 'Thriller', 'Malayalam', 2023, 4.60);

INSERT INTO books (title, author, description, cover_url, language, genre, publication_year, average_rating) VALUES
('The Last Review', 'Ava Stone', 'A reflective novel about criticism and identity.', NULL, 'English', 'Fiction', 2022, 4.70),
('Orma', 'Nivedita', 'A lyrical memoir about home and loss.', NULL, 'Malayalam', 'Memoir', 2021, 4.50);

INSERT INTO reviews (user_id, movie_id, rating, title, content, like_count) VALUES
(2, 1, 5, 'Beautifully restrained', 'A poetic, emotional film that lingers long after the credits.', 12);

INSERT INTO reviews (user_id, book_id, rating, title, content, like_count) VALUES
(2, 1, 5, 'Thoughtful and intimate', 'A sharp exploration of how stories shape who we become.', 9);
