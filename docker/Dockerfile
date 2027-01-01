# ---------- 阶段 1：前端构建（Node 10，与 .nvmrc 一致） ----------
FROM node:10-buster-slim AS frontend
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund || npm install --no-audit --no-fund
COPY . .
RUN npx gulp deploy

# ---------- 阶段 2：PHP 依赖（composer） ----------
FROM composer:2.2 AS phpdeps
WORKDIR /server
COPY server/composer.json server/composer.lock ./
RUN composer install --no-dev --no-interaction --prefer-dist --ignore-platform-reqs

# ---------- 阶段 3：运行时（PHP 7.4 + Apache） ----------
FROM php:7.4-apache
RUN docker-php-ext-install mysqli && a2enmod rewrite
COPY --from=phpdeps /server/vendor /var/www/html/server/vendor
COPY --from=frontend /app/build/ /var/www/html/
COPY docker/apache.conf /etc/apache2/sites-available/000-default.conf
# 深度链接回退规则放在 .htaccess（AllowOverride All 生效），不能写进 vhost 的 RewriteRule
COPY docker/.htaccess /var/www/html/.htaccess
COPY docker/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh \
    && mkdir -p /var/www/html/server/cache \
    && chown -R www-data:www-data /var/www/html/server \
    && chown www-data:www-data /var/www/html/.htaccess
EXPOSE 80
ENTRYPOINT ["/entrypoint.sh"]
CMD ["apache2-foreground"]
