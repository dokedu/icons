FROM node:26.12.1-bookworm-slim AS build
WORKDIR /app
RUN npm install -g pnpm@12.15.0
COPY . .
WORKDIR /app/site
RUN pnpm install --frozen-lockfile
ENV NUXT_APP_BASE_URL=/icons/
RUN pnpm build

FROM nginx:stable-alpine AS runtime
COPY site/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/site/.output/public /usr/share/nginx/html/icons
EXPOSE 3000
