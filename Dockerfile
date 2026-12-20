# A real create-bati app (React + Hono, no database): the scaffolder runs at build time.
FROM node:26-alpine@sha256:454d0b047f8c94058fee4e5c4c05c6ff84eb61989321c334cbb6f343f295a9eb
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
