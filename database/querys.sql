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
    region VARCHAR(100),
    commune VARCHAR(100),
    event_date TIMESTAMP,
    status VARCHAR(30),

    CONSTRAINT fk_event_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

INSERT INTO events (user_id, title, description, latitude, longitude, region, commune, event_date, status) VALUES
(1001, 'Expo Dragon Ball', 'Exposición Dragon Ball', -33.4372, -70.6506, 'Region Metropolitana','San Miguel', '2026-12-02 18:00:00', 'activo'),
(1000, 'Comic Con Chile', 'Evento de comics y manga', -33.4489, -70.6693, 'Region Metropolitana','Santiago', '2026-10-10 15:00:00', 'activo'),
(1000, 'Expo Anime', 'Convencion anime', -33.4372, -70.6506, 'Region Metropolitana','Providencia', '2026-11-05 18:00:00', 'activo');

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
    status VARCHAR(30) CHECK (status IN ('pendiente', 'publicada', 'rechazada')),
    images JSON,

    CONSTRAINT fk_artwork_creator
        FOREIGN KEY (creator_id)
        REFERENCES creator(creator_id)
        ON DELETE CASCADE
);


INSERT INTO artwork (creator_id, title, description, artwork_type, publication_date, images) VALUES
(2000, 'Casador X', 'El cuarto mundo', 'anime', CURRENT_TIMESTAMP, 'publicada', '["https://img.magnific.com/foto-gratis/chica-anime-corazones-palo_23-2152020035.jpg?w=360", "https://esle.io/storage/app/117290/drawing-easy-anime-girl-for-coloring.jpg"]'),
(2000, 'Cyber Samurai', 'Manga futurista', 'manga', CURRENT_TIMESTAMP,'publicada', '["https://img.magnific.com/foto-gratis/chica-anime-corazones-palo_23-2152020035.jpg?w=360", "https://i.pinimg.com/originals/6c/01/db/6c01dbdb17bbbda3f608103d638f752b.jpg"]'),
(2001, 'Magic World', 'Fantasia medieval', 'comic', CURRENT_TIMESTAMP,'publicada', '["https://i.pinimg.com/736x/9e/e7/b3/9ee7b393ec767668d075cd0a028d2dc9.jpg", "https://i.pinimg.com/236x/3b/96/fd/3b96fd6a16a55af02957eccb527a6363.jpg"]');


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

CREATE TABLE "comments" (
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


select * from "comments";

INSERT INTO "comments" (user_id, artwork_id, chapter_id, contents, created_at, is_reported) VALUES
(1001, 4001, 5002, 'Esto es la peor que he visto, este tipo no sabe nada de arte', CURRENT_TIMESTAMP, true),
(1000, 4000, 5001, 'Excelente abra artistica. Me ancamto', CURRENT_TIMESTAMP, false);


-- ***********************
-- TABLA reactions
-- ***********************
CREATE TABLE reactions (
    reaction_id INT GENERATED ALWAYS AS IDENTITY (START WITH 7000 INCREMENT BY 1) PRIMARY KEY,
    artwork_id INT NOT NULL,
    user_id INT NOT NULL,           
    reaction_type VARCHAR(20), -- 'like', 'love', 'funny'
    reaction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_user_artwork_reaction UNIQUE (artwork_id, user_id),
    FOREIGN KEY (artwork_id) REFERENCES artwork(artwork_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

INSERT INTO reactions (artwork_id, user_id, reaction_type, reaction_date) VALUES 
(4000, 1000, 'like', CURRENT_TIMESTAMP),
(4000, 1001, 'love', CURRENT_TIMESTAMP),
(4001, 1001, 'funny', CURRENT_TIMESTAMP);

select * from reactions


-- ***********************
-- TABLA reports
-- ***********************
CREATE TABLE reports (
    report_id INT GENERATED ALWAYS AS IDENTITY (START WITH 8000 INCREMENT BY 1) PRIMARY KEY,
    comment_id INT NOT NULL,
    user_id INT NOT NULL,           
    report_status VARCHAR(20), -- 'open', 'closed',
    reason TEXT,
    report_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (comment_id) REFERENCES "comments"(comment_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

INSERT INTO reports (comment_id, user_id, report_status, reason, report_date) VALUES 
(6001, 1001, 'open', 'Este comentario es inadecuado', CURRENT_TIMESTAMP);

select * from reports 

-- ***********************
-- TABLA ratings
-- ***********************
--CREATE TABLE ratings (
--    raiting_id INT GENERATED ALWAYS AS IDENTITY (START WITH 8000 INCREMENT BY 1) PRIMARY KEY,
--    artwork_id INT NOT NULL,
--    user_id INT NOT NULL,    
--    rating INT CHECK (rating BETWEEN 1 AND 7),
--    rating_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--    FOREIGN KEY (artwork_id) REFERENCES artwork(artwork_id),
--    FOREIGN KEY (user_id) REFERENCES users(user_id)
--);


--///////////////////////// otras querys ////////////////////////////

-- ALTER TABLE perfil_creador RENAME TO creador;
-- ALTER TABLE commentation RENAME TO "comments";
-- ALTER TABLE users RENAME COLUMN password_hash TO password;
-- DELETE FROM users WHERE user_id = 1;
-- ALTER TABLE events ADD COLUMN region VARCHAR(100);
-- ALTER TABLE artwork  DROP COLUMN average_rating;
-- UPDATE events set region = 'Región Metropolitana' where user_id = 1000;
-- update artwork set images = '["https://i.pinimg.com/736x/9e/e7/b3/9ee7b393ec767668d075cd0a028d2dc9.jpg", "https://i.pinimg.com/236x/3b/96/fd/3b96fd6a16a55af02957eccb527a6363.jpg"]' where artwork_id = 4002
-- ALTER TABLE artwork ADD COLUMN images JSON;
--ALTER TABLE artwork ALTER COLUMN images TYPE TEXT USING config::TEXT;
