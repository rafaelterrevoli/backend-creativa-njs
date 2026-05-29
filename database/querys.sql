CREATE DATABASE db_creativa;

-- ***********************
-- TABLA USUARIO
-- ***********************

CREATE TABLE users (
    user_id INT GENERATED ALWAYS AS IDENTITY (START WITH 1000 INCREMENT BY 1) PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL, 
    role VARCHAR(10) NOT NULL DEFAULT 'client',
    commune VARCHAR(100),
    phone VARCHAR(15) NOT NULL,
    address TEXT NOT NULL,
    age INT NOT NULL DEFAULT 0,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (name, email, password_hash, role, commune, phone, address, age, registration_date) VALUES
('Stefani Terrevoli', 'stefi@test.com', '$2a$10$dMonR3uRrwUgoUhUXgUlduB2DmborpKnu8ELgeOoWz.rGC17n7cY6', 'admin', 'Providencia', '+56949705414', 'Av. Providencia 1247', 24, CURRENT_TIMESTAMP),
('Rafael Terrevoli', 'rafael@test.com', '$2a$10$dMonR3uRrwUgoUhUXgUlduB2DmborpKnu8ELgeOoWz.rGC17n7cY6', 'client', 'San Miguel', '+56936688527', 'Primera Transversal 5875 Dpto 1104', 51, CURRENT_TIMESTAMP );


select * from users

-- ***********************
-- TABLA CREADOR
-- ***********************

CREATE TABLE creator (
    creator_id INT GENERATED ALWAYS AS IDENTITY (START WITH 2000 INCREMENT BY 1) PRIMARY KEY,
    user_id INT NOT NULL UNIQUE, -- un usuario solo pueda tener un perfil de creador (UNIQUE)
    artistic_name VARCHAR(150) NOT NULL,
    biography TEXT,
    social_media TEXT,
    total_followers INT DEFAULT 0,

    CONSTRAINT fk_profile_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

select * from creator;

INSERT INTO creator (user_id, artistic_name, biography, social_media, total_followers) VALUES
(1000, 'StefiDraw', 'Ilustradora manga', '@mariadraw', 3500),
(1001, 'RafaArt', 'Artista digital Mapuche', '@rafaart', 5000);


-- ***********************
-- TABLA EVENTO
-- ***********************


CREATE TABLE events (
    event_id INT GENERATED ALWAYS AS IDENTITY (START WITH 3000 INCREMENT BY 1) PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    latitude FLOAT,
    longitude FLOAT,
    commune VARCHAR(100),
    event_date TIMESTAMP,
    status VARCHAR(30),

    CONSTRAINT fk_event_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

INSERT INTO events (user_id, title, description, latitude, longitude, commune, event_date, status) VALUES
(1000, 'Comic Con Chile', 'Evento de comics y manga', -33.4489, -70.6693, 'Santiago', '2026-10-10 15:00:00', 'activo'),
(1000, 'Expo Anime', 'Convencion anime', -33.4372, -70.6506, 'Providencia', '2026-11-05 18:00:00', 'activo');

select * from events


-- ***********************
-- TABLA OBRA
-- ***********************

CREATE TABLE artwork (
    artwork_id INT GENERATED ALWAYS AS IDENTITY (START WITH 4000 INCREMENT BY 1) PRIMARY KEY,
    creator_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    artwork_type VARCHAR(100),
    publication_date TIMESTAMP,
    total_reads INT DEFAULT 0,
    average_rating NUMERIC(2, 1) NOT NULL DEFAULT 0.0,
    status VARCHAR(30) CHECK (status IN ('pendiente', 'publicada', 'rechazada')),

    CONSTRAINT fk_artwork_creator
        FOREIGN KEY (creator_id)
        REFERENCES creator(creator_id)
        ON DELETE CASCADE
);


INSERT INTO artwork (creator_id, title, description, artwork_type, publication_date, total_reads, average_rating, status) VALUES
(2000, 'Cyber Samurai', 'Manga futurista', 'manga', CURRENT_TIMESTAMP, 1500, 4.8, 'publicada'),
(2001, 'Magic World', 'Fantasia medieval', 'comic', CURRENT_TIMESTAMP, 900, 4.5, 'publicada');


select * from artwork


-- ***********************
-- TABLA CAPITULO
-- ***********************===

CREATE TABLE chapter (
    chapter_id INT GENERATED ALWAYS AS IDENTITY (START WITH 5000 INCREMENT BY 1) PRIMARY KEY,
    artwork_id INT NOT NULL,
    chapter_number INT,
    title VARCHAR(200),
    publication_date TIMESTAMP,
    is_paid BOOLEAN DEFAULT FALSE,
    price NUMERIC(5, 2) NOT NULL DEFAULT 0.0,

    CONSTRAINT fk_chapter_artwork
        FOREIGN KEY (artwork_id)
        REFERENCES artwork(artwork_id)
        ON DELETE CASCADE
);

INSERT INTO chapter (artwork_id, chapter_number, title, publication_date, is_paid, price) VALUES
(4000, 87, 'El despertar', CURRENT_TIMESTAMP, false, 00.00),
(4000, 88, 'La batalla', CURRENT_TIMESTAMP, true, 9.99),
(4001, 10, 'Inicio magico', CURRENT_TIMESTAMP, true, 15.00);

select * from chapter;


-- ***********************
-- TABLA COMENTARIO
-- ***********************

CREATE TABLE commentation (
    comment_id INT GENERATED ALWAYS AS IDENTITY (START WITH 6000 INCREMENT BY 1) PRIMARY KEY,
    user_id INT NOT NULL,
    artwork_id INT NOT NULL,
    chapter_id INT NOT NULL,
    contents TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_reported BOOLEAN DEFAULT FALSE,

    CONSTRAINT fk_comment_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_comment_artwork
        FOREIGN KEY (artwork_id)
        REFERENCES artwork(artwork_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_comment_chapter
        FOREIGN KEY (chapter_id)
        REFERENCES chapter(chapter_id)
        ON DELETE CASCADE
);


select * from commentation;

INSERT INTO commentation (user_id, artwork_id, chapter_id, contents, created_at, is_reported) VALUES
(1000, 4000, 5001, 'Excelente obra artística. Me encantó', CURRENT_TIMESTAMP, false);


--///////////////////////// otras querys ////////////////////////////

-- ALTER TABLE perfil_creador RENAME TO creador;
-- ALTER TABLE users RENAME COLUMN password_hash TO password;
-- DELETE FROM users WHERE user_id = 1;