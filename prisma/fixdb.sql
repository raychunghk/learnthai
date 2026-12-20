SET search_path TO thai;

 


ON CONFLICT (label) DO NOTHING; -- Use label as a unique check
-- Dynamically get new set IDs
DO $$
DECLARE
    archaic_kh_set_id INT;
    ch_set_id INT;
    s_set_id INT;
BEGIN
    -- Fetch the IDs of the newly inserted or existing sets
    SELECT id INTO archaic_kh_set_id FROM thai."Set" WHERE label = 'Archaic Kh Consonants';
    SELECT id INTO ch_set_id FROM thai."Set" WHERE label = 'Ch Consonants High Tone';
    SELECT id INTO s_set_id FROM thai."Set" WHERE label = 'S Consonants High Tone';

    -- Set 14: Keep ค (id 36), move ฃ (35), ฅ (37), ฆ (38) to Archaic Kh Consonants
    update thai."Item"
    SET "set_id" = archaic_kh_set_id
    WHERE "set_id" = 14 AND id IN (35, 37, 38);
    update thai."Item"
    SET pronunciation = 'kh', "consonantClass" = 'low'
    WHERE id = 36;

    -- Set 17: Keep ข (id 34), move ฉ (41), ช (42), ฌ (44) to Ch Consonants High Tone
    update thai."Item"
    SET "set_id" = ch_set_id
    WHERE "set_id" = 17 AND id IN (41, 42, 44);
    update thai."Item"
    SET pronunciation = 'kh', "consonantClass" = 'high'
    WHERE id = 34;

    -- Set 19: Keep ส (id 72), move ศ (70), ษ (71) to S Consonants High Tone
    update thai."Item"
    SET "set_id" = s_set_id
    WHERE "set_id" = 19 AND id IN (70, 71);
    update thai."Item"
    SET pronunciation = 's', "consonantClass" = 'low'
    WHERE id = 72;

    -- Set 6: Merge โอะ (keep id 23, delete id 24)
    update thai."Item"
    SET meaning = 'table, big',
        mnemonic = 'Short "o" like "lot" or "go"',
        emoji = '🪑🐘',
        "vowelLength" = 'short'
    WHERE id = 23;
    DELETE FROM thai."Item" WHERE id = 24;
END $$;

-- Verify changes
SELECT id, "set_id", symbol, pronunciation, meaning, "consonantClass", "vowelLength"
FROM "Item"
WHERE "set_id" IN (6, 14, 17, 19) OR "set_id" IN (
    (SELECT id FROM thai."Set" WHERE label = 'Archaic Kh Consonants'),
    (SELECT id FROM thai."Set" WHERE label = 'Ch Consonants High Tone'),
    (SELECT id FROM thai."Set" WHERE label = 'S Consonants High Tone')
)
ORDER BY "set_id", pronunciation;

-- Optional: Ensure sequence is up-to-date
SELECT setval('"Set_id_seq"', (SELECT MAX(id) FROM thai."Set"), true);
SELECT setval('"Item_id_seq"', (SELECT MAX(id) FROM "Item"), true);