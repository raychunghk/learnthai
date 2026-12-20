#!/bin/sh
# Override with DB_HOST env var if the DB host moves again.
DB_HOST="${DB_HOST:-192.168.0.133}"
pg_dump -h "$DB_HOST" -U postgres -d thai_game > thai_game_backup.sql
