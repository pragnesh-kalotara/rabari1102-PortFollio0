# Production image for www.thepragnesh.in: a Hostinger VPS, deployed by Coolify (see README, Hosting).
#
#   docker build -t portfolio . && docker run --rm -p 8080:80 portfolio     then open localhost:8080

# Same Node version as .github/workflows/seo-ci.yml. The build fails if the SEO check fails.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# Optional. Sends the contact form by email; without it the form opens WhatsApp. The key ends up in
# the browser bundle by design, so a build argument is fine. Never pass a real secret this way.
ARG VITE_WEB3FORMS_KEY=""
RUN npm run build

FROM nginx:1.30-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/robots.txt || exit 1
