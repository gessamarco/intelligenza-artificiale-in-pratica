FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json ./
COPY web ./web
COPY worker ./worker
COPY scripts ./scripts
COPY drizzle ./drizzle
RUN mkdir -m 0700 /data \
    && touch /data/.volume \
    && chown -R node:node /data \
    && node scripts/build.mjs
ENV NODE_ENV=production \
    PORT=8787 \
    BIND_ADDRESS=0.0.0.0 \
    COURSE_DATABASE=/data/corso.sqlite
USER node
EXPOSE 8787
CMD ["node", "scripts/serve.mjs"]
