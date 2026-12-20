
\connect thai_game
SET search_path TO thai;

-- Insert new sets to handle additional duplicates
INSERT INTO "Set" (label, category, description, difficulty, "toneFocus")
VALUES 
    ('Th Consonants High Tone 1', 'Consonants', 'Th sounds high tone part 1', 1, ARRAY['high']::text[]),
    ('Th Consonants High Tone 2', 'Consonants', 'Th sounds high tone part 2', 2, ARRAY['high']::text[]),
    ('Ph Consonants High Tone', 'Consonants', 'Ph sounds high tone', 2, ARRAY['high']::text[]),
    ('H Consonants High Tone', 'Consonants', 'H sounds high tone', 3, ARRAY['high']::text[])
ON CONFLICT (label) DO NOTHING;

-- Dynamically get set IDs
DO $$
DECLARE
    archaic_kh_set_id INT;  -- For 'Archaic Kh Consonants'
    ch_set_id INT;         -- For 'Ch Consonants High Tone'
    s_set_id INT;          -- For 'S Consonants High Tone'
    th_set_1_id INT;
    th_set_2_id INT;
    ph_set_id INT;
    h_set_id INT;
BEGIN
    -- Fetch existing set IDs
    SELECT id INTO archaic_kh_set_id FROM "Set" WHERE label = 'Archaic Kh Consonants';
    SELECT id INTO ch_set_id FROM "Set" WHERE label = 'Ch Consonants High Tone';
    SELECT id INTO s_set_id FROM "Set" WHERE label = 'S Consonants High Tone';
    SELECT id INTO th_set_1_id FROM "Set" WHERE label = 'Th Consonants High Tone 1';
    SELECT id INTO th_set_2_id FROM "Set" WHERE label = 'Th Consonants High Tone 2';
    SELECT id INTO ph_set_id FROM "Set" WHERE label = 'Ph Consonants High Tone';
    SELECT id INTO h_set_id FROM "Set" WHERE label = 'H Consonants High Tone';

    -- Set 5: Keep เอ (id 20), move เอะ (id 19) to Set 6
    UPDATE "Item" SET set_id = 6 WHERE set_id = 5 AND id = 19;
    UPDATE "Item" SET pronunciation = 'e', vowelLength = 'long' WHERE id = 20;

    -- Set 6: Keep แอ (id 22), move แอะ (id 21) to Set 5, merge โอะ (fix ID 24)
    UPDATE "Item" SET set_id = 5 WHERE set_id = 6 AND id = 21;
    UPDATE "Item" SET pronunciation = 'ae', vowelLength = 'long' WHERE id = 22;
    UPDATE "Item" 
    SET meaning = 'table, big', mnemonic = 'Short "o" like "lot" or "go"', emoji = '🪑🐘', vowelLength = 'short'
    WHERE id = 23;
    DELETE FROM "Item" WHERE id = 24;  -- Remove duplicate โอะ

    -- Set 16: Keep น (id 57), move ณ (id 51) to Set 15 (correcting CSV typo)
    UPDATE "Item" SET set_id = 15 WHERE set_id = 16 AND id = 51;
    UPDATE "Item" SET pronunciation = 'n', consonantClass = 'low' WHERE id = 57;

    -- Set 18: Keep ท (id 55), move others
    UPDATE "Item" SET set_id = th_set_1_id WHERE set_id = 18 AND id IN (48, 49);  -- ฐ, ฑ
    UPDATE "Item" SET set_id = th_set_2_id WHERE set_id = 18 AND id IN (50, 54, 56);  -- ฒ, ถ, ธ
    UPDATE "Item" SET pronunciation = 'th', consonantClass = 'high' WHERE id = 55;

    -- Set 19: Keep พ (id 62), move ภ (id 64) to Ph set
    UPDATE "Item" SET set_id = ph_set_id WHERE set_id = 19 AND id = 64;
    UPDATE "Item" SET pronunciation = 'ph', consonantClass = 'high' WHERE id = 62;

    -- Set 20: Keep ห (id 73), move ฮ (id 76)
    UPDATE "Item" SET set_id = h_set_id WHERE set_id = 20 AND id = 76;
    UPDATE "Item" SET pronunciation = 'h', consonantClass = 'high' WHERE id = 73;

    -- Set 21: Keep ฆ (id 38), move ฃ (35), ฅ (37) to Set 14
    UPDATE "Item" SET set_id = 14 WHERE set_id = 21 AND id IN (35, 37);
    UPDATE "Item" SET pronunciation = 'kh', consonantClass = 'low' WHERE id = 38;

    -- Set 22: Keep ช (id 42), move ฉ (41), ฌ (44) to Set 17
    UPDATE "Item" SET set_id = 17 WHERE set_id = 22 AND id IN (41, 44);
    UPDATE "Item" SET pronunciation = 'ch', consonantClass = 'high' WHERE id = 42;

    -- Set 23: Keep ศ (id 70), move ษ (id 71) to Set 19
    UPDATE "Item" SET set_id = 19 WHERE set_id = 23 AND id = 71;
    UPDATE "Item" SET pronunciation = 's', consonantClass = 'low' WHERE id = 70;
END $$;

-- Verify changes
SELECT id, set_id, symbol, pronunciation, meaning, consonantClass, vowelLength
FROM "Item"
WHERE set_id IN (5, 6, 14, 16, 17, 18, 19, 20, 21, 22, 23) OR set_id IN (
    (SELECT id FROM "Set" WHERE label = 'Th Consonants High Tone 1'),
    (SELECT id FROM "Set" WHERE label = 'Th Consonants High Tone 2'),
    (SELECT id FROM "Set" WHERE label = 'Ph Consonants High Tone'),
    (SELECT id FROM "Set" WHERE label = 'H Consonants High Tone')
)
ORDER BY set_id, pronunciation;

-- Ensure sequence is up-to-date
SELECT setval('"Set_id_seq"', (SELECT MAX(id) FROM "Set"), true);
SELECT setval('"Item_id_seq"', (SELECT MAX(id) FROM "Item"), true);