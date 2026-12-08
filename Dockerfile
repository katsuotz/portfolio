FROM oven/bun:1-alpine AS build

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

FROM oven/bun:1-alpine

WORKDIR /app
COPY --from=build /app/out ./out

EXPOSE 4000
CMD ["bun", "x", "serve@14", "out", "-l", "4000"]