-- Der Projektstand ist ein verpflichtendes Feld.
ALTER TABLE anzeigen
    ALTER COLUMN projektstand SET NOT NULL;


ALTER TABLE anzeigen
    ADD CONSTRAINT uq_anzeigen_id_eigentuemer
        UNIQUE (id, eigentuemer_id);


ALTER TABLE unterhaltungen
    ADD CONSTRAINT fk_unterhaltungen_anzeige_eigentuemer
        FOREIGN KEY (anzeige_id, eigentuemer_id)
            REFERENCES anzeigen (id, eigentuemer_id);

ALTER TABLE unterhaltungen
    DROP CONSTRAINT fk_unterhaltungen_anzeige;