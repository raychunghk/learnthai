import json

# Load the JSON document
with open('thaiSets.json', 'r') as file:
    data = json.load(file)

# Function to split a set into chunks of 6 or fewer items
def split_set(set_data, original_label):
    new_sets = []
    chunk_size = 6
    for i in range(0, len(set_data["data"]), chunk_size):
        chunk = set_data["data"][i:i + chunk_size]
        new_set = {
            "id": len(data) + 1,
            "label": f"{original_label}.{len(new_sets) + 1}" if len(set_data["data"]) > 6 else original_label,
            "data": chunk
        }
        new_sets.append(new_set)
    return new_sets

# Function to classify consonants by tone (based on Thai linguistics)
def classify_consonant_tone(symbol):
    low_tone_consonants = {'ง', 'ด', 'บ', 'ป', 'อ'}  # Examples of low-tone consonants
    mid_tone_consonants = {'ก', 'จ', 'ฎ', 'ต', 'บ', 'ป', 'อ'}  # Examples of mid-tone consonants (context-dependent)
    high_tone_consonants = {'ข', 'ฉ', 'ช', 'ฌ', 'ฐ', 'ฑ', 'ฒ', 'ถ', 'ท', 'ธ', 'ผ', 'ฝ', 'พ', 'ฟ', 'ภ', 'ศ', 'ษ', 'ส', 'ห', 'ฮ', 'ฬ'}

    if symbol in high_tone_consonants:
        return "High Tone"
    elif symbol in low_tone_consonants:
        return "Low Tone"
    else:
        return "Mid Tone"  # Default to mid-tone if not clearly high or low (context-dependent)

# Process the data
new_data = []

# Process non-consonant sets (Diphthongs, Vowels, Tones, Special Characters)
non_consonant_sets = [s for s in data if not s["label"].startswith("Consonants")]
for set_item in non_consonant_sets:
    if len(set_item["data"]) > 6:
        new_sets = split_set(set_item, set_item["label"])
        new_data.extend(new_sets)
    else:
        new_data.append(set_item)

# Process consonant sets (Sets 9-12) and re-arrange by tone
consonant_sets = [s for s in data if s["label"].startswith("Consonants")]
all_consonants = []
for consonant_set in consonant_sets:
    all_consonants.extend(consonant_set["data"])

# Group consonants by tone
low_tone_consonants = [c for c in all_consonants if classify_consonant_tone(c["symbol"]) == "Low Tone"]
mid_tone_consonants = [c for c in all_consonants if classify_consonant_tone(c["symbol"]) == "Mid Tone"]
high_tone_consonants = [c for c in all_consonants if classify_consonant_tone(c["symbol"]) == "High Tone"]

# Split and create new sets for each tone category
for i, (tone_group, tone_name) in enumerate([
    (low_tone_consonants, "Low Tone"),
    (mid_tone_consonants, "Mid Tone"),
    (high_tone_consonants, "High Tone")
]):
    for j, chunk in enumerate([tone_group[i:i + 6] for i in range(0, len(tone_group), 6)]):
        new_set = {
            "id": len(new_data) + 1,
            "label": f"Consonants {tone_name} Set {j + 1}",
            "data": chunk
        }
        new_data.append(new_set)

# Save the re-arranged data to a new JSON file
with open('thaiSets2.json', 'w', encoding='utf-8') as file:
    json.dump(new_data, file, ensure_ascii=False, indent=2)

print("Re-arranged data has been saved to 'rearranged_thai_language_sets.json'")