FROM php:8.4-apache
RUN apt-get update \
 && apt-get install -y --no-install-recommends libonig-dev \
 && docker-php-ext-install pdo_mysql mbstring \
 && rm -rf /var/lib/apt/lists/* \
 && a2enmod rewrite headers
ENV APACHE_DOCUMENT_ROOT=/var/www/html/public
RUN sed -ri 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf /etc/apache2/apache2.conf /etc/apache2/conf-available/*.conf \
 && printf "<Directory /var/www/html/public>\n    AllowOverride All\n    Require all granted\n</Directory>\n" > /etc/apache2/conf-available/estet-autoplus.conf \
 && a2enconf estet-autoplus
WORKDIR /var/www/html
COPY php.ini /usr/local/etc/php/conf.d/estet-autoplus.ini
COPY . .
RUN mkdir -p storage/uploads && chown -R www-data:www-data storage && chmod -R 750 storage
EXPOSE 80
