#!/bin/bash

# Define the date format
CURRENT_DATE=$(date +"%y%m%d%H%M%S")

# Define the backup file name with the full path
CURRENT_DIR=$(pwd)
BACKUP_FILE="$CURRENT_DIR/thai_game_bk_$CURRENT_DATE.sql"

# Run pg_dump with the dynamically generated file name
pg_dump service=myservice -n thai -f "$BACKUP_FILE" 

echo "Backup completed. File saved as $BACKUP_FILE"