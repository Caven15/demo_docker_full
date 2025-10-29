CREATE TABLE IF NOT EXISTS books (
	id SERIAL PRIMARY KEY,
	title VARCHAR(100),
	author VARCHAR(100)
);


INSERT INTO books (title, author)
VALUES
	('L''étranger', 'Albert Camus'),
	('Les fourmis', 'Bernard Werber'),
	('DevOps pour les nuls', 'Alexandre')
ON CONFLICT DO NOTHING;