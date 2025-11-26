# Руководство по развертыванию

## 🚀 Развертывание на различных платформах

### Netlify

1. **Установите Netlify CLI** (опционально):
```bash
npm install -g netlify-cli
```

2. **Соберите проект**:
```bash
npm run build
```

3. **Разверните**:
```bash
netlify deploy --prod --dir=dist/angular-project
```

**Или через веб-интерфейс:**
- Подключите GitHub репозиторий
- Build command: `npm run build`
- Publish directory: `dist/angular-project`

### Vercel

1. **Установите Vercel CLI**:
```bash
npm install -g vercel
```

2. **Разверните**:
```bash
vercel
```

**Или через веб-интерфейс:**
- Импортируйте проект из GitHub
- Framework Preset: Angular
- Build Command: `npm run build`
- Output Directory: `dist/angular-project`

### Firebase Hosting

1. **Установите Firebase CLI**:
```bash
npm install -g firebase-tools
```

2. **Инициализируйте Firebase**:
```bash
firebase init hosting
```

3. **Настройте `firebase.json`**:
```json
{
  "hosting": {
    "public": "dist/angular-project",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

4. **Соберите и разверните**:
```bash
npm run build
firebase deploy
```

### GitHub Pages

1. **Установите `angular-cli-ghpages`**:
```bash
npm install -g angular-cli-ghpages
```

2. **Соберите с правильным base-href**:
```bash
ng build --base-href https://yourusername.github.io/repository-name/
```

3. **Разверните**:
```bash
ngh --dir=dist/angular-project
```

### Docker

**Создайте `Dockerfile`**:
```dockerfile
# Stage 1: Build
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Serve
FROM nginx:alpine
COPY --from=build /app/dist/angular-project /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Создайте `nginx.conf`**:
```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

**Соберите и запустите Docker образ**:
```bash
docker build -t modernsite .
docker run -p 8080:80 modernsite
```

### AWS S3 + CloudFront

1. **Соберите проект**:
```bash
npm run build
```

2. **Создайте S3 bucket** и настройте его для хостинга статического сайта

3. **Загрузите файлы**:
```bash
aws s3 sync dist/angular-project s3://your-bucket-name --delete
```

4. **Настройте CloudFront** для распространения контента

5. **Настройте правило перенаправления** для SPA в S3:
```xml
<RoutingRules>
  <RoutingRule>
    <Condition>
      <HttpErrorCodeReturnedEquals>404</HttpErrorCodeReturnedEquals>
    </Condition>
    <Redirect>
      <ReplaceKeyWith>index.html</ReplaceKeyWith>
    </Redirect>
  </RoutingRule>
</RoutingRules>
```

## 🔧 Настройки production

### Оптимизация сборки

**angular.json** - production конфигурация:
```json
{
  "configurations": {
    "production": {
      "optimization": true,
      "outputHashing": "all",
      "sourceMap": false,
      "namedChunks": false,
      "aot": true,
      "extractLicenses": true,
      "budgets": [
        {
          "type": "initial",
          "maximumWarning": "500kb",
          "maximumError": "1mb"
        }
      ]
    }
  }
}
```

### Environment variables

Создайте файлы окружения:

**src/environments/environment.ts** (development):
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
```

**src/environments/environment.prod.ts** (production):
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.yoursite.com'
};
```

## 📊 Мониторинг и аналитика

### Google Analytics

Установите:
```bash
npm install @angular/fire
```

Настройте в `app.config.ts`:
```typescript
import { provideAnalytics, getAnalytics } from '@angular/fire/analytics';

export const appConfig: ApplicationConfig = {
  providers: [
    // ...
    provideAnalytics(() => getAnalytics()),
  ]
};
```

### Sentry (Error tracking)

Установите:
```bash
npm install @sentry/angular
```

Инициализируйте в `main.ts`:
```typescript
import * as Sentry from "@sentry/angular";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: environment.production ? 'production' : 'development',
});
```

## 🔒 Безопасность

### Content Security Policy (CSP)

Добавьте в `index.html`:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline';">
```

### HTTPS

Всегда используйте HTTPS в production. Большинство хостинг-платформ предоставляют бесплатные SSL сертификаты через Let's Encrypt.

## 🧪 Pre-deployment checklist

- [ ] Все тесты пройдены
- [ ] Production сборка успешна
- [ ] Environment переменные настроены
- [ ] SEO мета-теги добавлены
- [ ] Analytics настроены
- [ ] Error tracking настроен
- [ ] HTTPS включен
- [ ] Redirects настроены
- [ ] 404 страница создана
- [ ] Performance оптимизирована
- [ ] Lighthouse score > 90

## 🔄 CI/CD

### GitHub Actions

Создайте `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Deploy to Netlify
      uses: netlify/actions/cli@master
      env:
        NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
        NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
      with:
        args: deploy --prod --dir=dist/angular-project
```

## 📱 PWA Configuration (опционально)

Для превращения приложения в PWA:

```bash
ng add @angular/pwa
```

Это добавит:
- Service Worker
- Web App Manifest
- Иконки для различных устройств
- Offline поддержку

## 🌐 Интернационализация (опционально)

Для поддержки нескольких языков:

```bash
ng add @angular/localize
```

Настройте в `angular.json`:
```json
{
  "i18n": {
    "sourceLocale": "en",
    "locales": {
      "ru": "src/locale/messages.ru.xlf"
    }
  }
}
```

## 📈 Performance Tips

1. **Lazy Loading** - уже реализовано для всех страниц
2. **Preloading Strategy** - настройте в `app.config.ts`
3. **Compression** - используйте gzip/brotli на сервере
4. **CDN** - используйте для статических ресурсов
5. **Caching** - настройте Service Worker для кэширования
6. **Image Optimization** - используйте WebP формат
7. **Code Splitting** - Angular делает это автоматически

## 🐛 Troubleshooting

### Routing не работает на production

Убедитесь, что сервер настроен на перенаправление всех запросов на `index.html`:

**Nginx**:
```nginx
try_files $uri $uri/ /index.html;
```

**Apache** (`.htaccess`):
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### Большой размер bundle

1. Проанализируйте bundle:
```bash
npm run build -- --stats-json
npx webpack-bundle-analyzer dist/angular-project/stats.json
```

2. Удалите неиспользуемый код
3. Используйте динамические импорты
4. Оптимизируйте зависимости

---

**Поддержка**: Если возникли вопросы, создайте issue в репозитории.
