##### DEPENDENCIES
FROM node:18-alpine AS deps
RUN apk add --no-cache libc6-compat openssl
WORKDIR /app
RUN npm install -g pnpm
COPY package.json pnpm-lock.yaml prisma/ ./
RUN --mount=type=cache,target=/root/.local/share/pnpm/store pnpm install --frozen-lockfile

##### BUILDER
FROM node:18-alpine AS builder
ARG DATABASE_URL
ARG NEXT_PUBLIC_BASE_PREFIX
WORKDIR /app
RUN npm install -g pnpm
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN --mount=type=cache,target=/root/.local/share/pnpm/store pnpm prisma generate
RUN echo "Checking Prisma client:" && \
    find . -name "libquery_engine-linux-musl-openssl-3.0.x.so.node" || \
    (echo "Prisma engine not found!" && exit 1)
RUN SKIP_ENV_VALIDATION=1 pnpm run build

##### RUNNER
FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# Install additional packages

RUN apk add --no-cache openssl bash nano curl wget busybox jq strace
RUN npm install -g pnpm
COPY --from=builder /app/next.config.js ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./
COPY --from=builder /app/pnpm-lock.yaml ./
COPY --from=builder /app/src/env.js ./src/env.js
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/node_modules/.pnpm/@prisma+client@6.5.0*/node_modules/.prisma/client ./node_modules/.prisma/client
RUN --mount=type=cache,target=/root/.local/share/pnpm/store pnpm install --prod --ignore-scripts
RUN echo "Verifying runner Prisma client:" && \
    find . -name "libquery_engine-linux-musl-openssl-3.0.x.so.node" || \
    echo "Prisma engine not found in runner!"
EXPOSE 8233
ENV PORT=8233
CMD ["node", "server.js"]

#sudo docker run -d --name learnthai -p 8233:8233   -e DATABASE_URL="postgresql://postgres:abcd%231234@192.168.0.131:5432/thai_game?schema=thai"   -e NEXT_PUBLIC_BASE_PREFIX="" learnthai
#sudo DOCKER_BUILDKIT=1 docker build -t learnthai   --build-arg DATABASE_URL="postgresql://postgres:abcd%231234@192.168.0.131:5432/thai_game?schema=thai"   --build-arg NEXT_PUBLIC_BASE_PREFIX="" .
#docker logs -f learnthai