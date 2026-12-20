#!/bin/sh
# Set DATABASE_URL in your environment first; do not commit it.
sudo DOCKER_BUILDKIT=1 docker build -t learnthai --build-arg DATABASE_URL="$DATABASE_URL" .
#docker logs -f learnthai
