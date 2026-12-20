sudo DOCKER_BUILDKIT=1 docker build -t learnthai   --build-arg DATABASE_URL="postgresql://postgres:abcd%231234@192.168.0.131:5432/thai_game?schema=thai"   --build-arg NEXT_PUBLIC_BASE_PREFIX="" .
#docker logs -f learnthai
