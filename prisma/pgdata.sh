# Define the date format
CURRENT_DATE=$(date +"%y%m%d%H%M%S")

# Define the backup file name with the full path
CURRENT_DIR=$(pwd)
BACKUP_FILE="$CURRENT_DIR/thai_game_data_$CURRENT_DATE.sql"

# Run pg_dump with data-only option
pg_dump service=myservice -n thai --data-only -f "$BACKUP_FILE"

echo "Backup completed. File saved as $BACKUP_FILE"