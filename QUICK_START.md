# 🚀 Quick Start Guide

Быстрое руководство по запуску и работе с проектом ModernSite.

## ⚡ Быстрый старт (5 минут)

### 1. Установка зависимостей
```bash
npm install
```

### 2. Запуск dev-сервера
```bash
npm start
```

Откройте браузер: **http://localhost:4200**

### 3. Сборка для production
```bash
npm run build
```

Готовые файлы в папке: **dist/angular-project**

## 📋 Доступные команды

```bash
# Разработка
npm start                    # Запуск dev-сервера
npm run build                # Production сборка
npm test                     # Запуск тестов
npm run lint                 # Проверка кода линтером

# Angular CLI
ng generate component my-component   # Создать компонент
ng generate service my-service       # Создать сервис
ng generate pipe my-pipe            # Создать пайп
ng serve                            # Dev-сервер
ng build                            # Сборка
ng test                             # Тесты
```

## 📂 Структура проекта

```
modernsite/
├── src/
│   ├── app/
│   │   ├── components/          # UI компоненты
│   │   │   ├── header/         # Шапка сайта
│   │   │   ├── footer/         # Подвал
│   │   │   ├── hero/           # Hero секция
│   │   │   ├── features/       # Преимущества
│   │   │   ├── services/       # Услуги
│   │   │   └── contact/        # Контактная форма
│   │   ├── pages/              # Страницы
│   │   │   ├── home/           # Главная
│   │   │   ├── about/          # О нас
│   │   │   ├── services/       # Услуги
│   │   │   └── contact/        # Контакты
│   │   ├── shared/             # Общие ресурсы
│   │   ├── app.ts              # Root компонент
│   │   ├── app.routes.ts       # Роутинг
│   │   └── app.config.ts       # Конфигурация
│   ├── styles.scss             # Глобальные стили
│   └── index.html              # HTML entry
├── public/                      # Статические файлы
├── README.md                    # Полная документация
├── DEPLOYMENT.md                # Руководство по деплою
├── BEST_PRACTICES.md            # Best practices
├── COMPONENTS.md                # Документация компонентов
└── package.json                 # Зависимости
```

## 🎨 Основные компоненты

### Header (Навигация)
```html
<app-header></app-header>
```
- Липкая позиция
- Адаптивное меню
- Роутинг

### Hero (Баннер)
```html
<app-hero></app-hero>
```
- Главный баннер
- CTA кнопки
- Анимации

### Features (Преимущества)
```html
<app-features></app-features>
```
- Grid карточек
- Иконки
- Hover эффекты

### Services (Услуги)
```html
<app-services></app-services>
```
- Описание услуг
- Списки функций
- Анимации

### Contact (Форма)
```html
<app-contact></app-contact>
```
- Реактивная форма
- Валидация
- Feedback

### Footer (Подвал)
```html
<app-footer></app-footer>
```
- Контакты
- Соц. сети
- Навигация

## 🔧 Частые задачи

### Изменить цветовую схему

Отредактируйте **src/styles.scss**:
```scss
// Основные цвета
$primary: #667eea;    // Ваш цвет
$secondary: #764ba2;  // Ваш цвет
```

### Добавить новую страницу

1. Создайте компонент:
```bash
ng generate component pages/my-page
```

2. Добавьте маршрут в **app.routes.ts**:
```typescript
{
  path: 'my-page',
  loadComponent: () => import('./pages/my-page/my-page.component')
    .then(m => m.MyPageComponent)
}
```

3. Добавьте ссылку в навигацию (**header.component.html**):
```html
<li class="nav-item">
  <a routerLink="/my-page" routerLinkActive="active">
    Моя страница
  </a>
</li>
```

### Добавить новую услугу

Отредактируйте **components/services/services.component.ts**:
```typescript
services: Service[] = [
  // ...existing services
  {
    icon: 'custom',
    title: 'Новая услуга',
    description: 'Описание',
    features: ['Функция 1', 'Функция 2']
  }
];
```

### Изменить контактные данные

Отредактируйте **components/footer/footer.component.html**:
```html
<span>+7 (999) 123-45-67</span>  <!-- Ваш телефон -->
<span>info@yoursite.com</span>   <!-- Ваш email -->
```

### Подключить API

Создайте сервис:
```bash
ng generate service shared/services/api
```

Пример сервиса:
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'https://api.yoursite.com';

  constructor(private http: HttpClient) {}

  getData() {
    return this.http.get(`${this.apiUrl}/data`);
  }
}
```

Используйте в компоненте:
```typescript
import { ApiService } from '../../shared/services/api.service';

export class MyComponent {
  data = signal<any>(null);

  constructor(private api: ApiService) {}

  async ngOnInit() {
    this.data.set(await firstValueFrom(this.api.getData()));
  }
}
```

## 🎯 Маршруты

| Путь | Описание | Компонент |
|------|----------|-----------|
| `/` | Главная страница | HomeComponent |
| `/about` | О нас | AboutComponent |
| `/services` | Услуги | ServicesPageComponent |
| `/contact` | Контакты | ContactPageComponent |

## 📱 Тестирование на устройствах

### Локальная сеть

1. Узнайте IP вашего компьютера:
```bash
# Windows
ipconfig

# Mac/Linux
ifconfig
```

2. Запустите сервер:
```bash
ng serve --host 0.0.0.0
```

3. Откройте на мобильном:
```
http://ВАШ_IP:4200
```

### Эмуляция устройств

В Chrome DevTools:
1. `F12` → Device Toolbar (Ctrl+Shift+M)
2. Выберите устройство
3. Проверьте отображение

## 🐛 Решение проблем

### Ошибки при npm install

```bash
# Очистите кэш
npm cache clean --force

# Удалите node_modules
rm -rf node_modules package-lock.json

# Переустановите
npm install
```

### Порт 4200 занят

```bash
# Используйте другой порт
ng serve --port 4300
```

### Ошибки TypeScript

```bash
# Проверьте версию Node.js (нужна 18+)
node --version

# Обновите зависимости
npm update
```

### Проблемы с роутингом

Убедитесь, что в **app.config.ts** подключен роутинг:
```typescript
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // ...
  ]
};
```

## 📚 Полезные ссылки

- **Полная документация**: [README.md](README.md)
- **Деплой**: [DEPLOYMENT.md](DEPLOYMENT.md)
- **Best Practices**: [BEST_PRACTICES.md](BEST_PRACTICES.md)
- **Компоненты**: [COMPONENTS.md](COMPONENTS.md)
- **Angular Docs**: https://angular.dev
- **TypeScript Docs**: https://www.typescriptlang.org

## 💡 Советы

1. **Горячая перезагрузка** - сохраните файл и изменения сразу появятся в браузере
2. **Console** - открывайте консоль браузера (F12) для отладки
3. **Angular DevTools** - установите расширение для Chrome/Firefox
4. **Git** - коммитьте изменения регулярно
5. **Документация** - изучайте официальную документацию Angular

## 🎓 Следующие шаги

1. ✅ Запустить проект
2. ✅ Изучить структуру
3. 📖 Прочитать README.md
4. 🎨 Кастомизировать дизайн
5. ⚙️ Подключить API
6. 🧪 Написать тесты
7. 🚀 Задеплоить

## 🆘 Нужна помощь?

- Изучите документацию в репозитории
- Посмотрите примеры кода в компонентах
- Проверьте официальную документацию Angular
- Поищите на Stack Overflow

---

**Приятной разработки! 🚀**
