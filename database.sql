CREATE TABLE utilizadores (
  id_utilizador integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome varchar(120) NOT NULL,
  email varchar(254) NOT NULL UNIQUE,
  palavra_passe text NOT NULL
);

CREATE TABLE bebes (
  id_bebe integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  id_utilizador integer NOT NULL,
  nome varchar(120) NOT NULL,
  data_nascimento date NOT NULL,
  genero varchar(30),
  peso_nascimento numeric(5, 2),
  altura_nascimento numeric(5, 2),
  CONSTRAINT bebes_utilizador_fk
    FOREIGN KEY (id_utilizador)
    REFERENCES utilizadores (id_utilizador)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE marcos (
  id_marco integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  id_bebe integer NOT NULL,
  titulo varchar(150) NOT NULL,
  data_marco date NOT NULL,
  descricao text,
  CONSTRAINT marcos_bebe_fk
    FOREIGN KEY (id_bebe)
    REFERENCES bebes (id_bebe)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE fotografias (
  id_foto integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  id_bebe integer NOT NULL,
  id_marco integer,
  url_ficheiro text NOT NULL,
  legenda text,
  data_upload timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT fotografias_bebe_fk
    FOREIGN KEY (id_bebe)
    REFERENCES bebes (id_bebe)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fotografias_marco_fk
    FOREIGN KEY (id_marco)
    REFERENCES marcos (id_marco)
    ON DELETE SET NULL
    ON UPDATE CASCADE
);

INSERT INTO utilizadores (nome, email, palavra_passe)
VALUES ('Utilizador Exemplo', 'exemplo@mail.pt', 'hash_exemplo');

INSERT INTO bebes (id_utilizador, nome, data_nascimento, genero, peso_nascimento, altura_nascimento)
VALUES (1, 'Lucas', DATE '2026-01-10', 'Masculino', 3.25, 49.50);

INSERT INTO marcos (id_bebe, titulo, data_marco, descricao)
VALUES (1, 'Primeiro Sorriso', DATE '2026-02-20', 'Sorriu pela primeira vez de manhã.');

INSERT INTO fotografias (id_bebe, id_marco, url_ficheiro, legenda)
VALUES (1, 1, '/static/img/sorriso.jpg', 'Manhã especial');