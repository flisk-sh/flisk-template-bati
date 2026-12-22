# A real create-bati app (React + Hono, no database): the scaffolder runs at build time.
FROM node:26-alpine@sha256:5f34ae846dc28d3666d2929d94301a3cf79ca946c36f467525ee869dfb171e33
WORKDIR /work
RUN npm create bati@0.0.343 app -- --react --hono --skip-git
WORKDIR /work/app
RUN npm install --ignore-scripts && npm run build
# The generated production server reads PORT and binds all interfaces.
ENV NODE_ENV=production
RUN chown -R node:node .
USER node
HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --retries=3 CMD nc -z 127.0.0.1 ${PORT:-3000} || exit 1
CMD ["npm", "run", "preview"]
