# 🤝 Руководство по внесению вклада

Спасибо за интерес к проекту ModernSite! Это руководство поможет вам внести свой вклад.

## 📋 Содержание

- [Начало работы](#начало-работы)
- [Процесс разработки](#процесс-разработки)
- [Стандарты кода](#стандарты-кода)
- [Коммиты](#коммиты)
- [Pull Requests](#pull-requests)
- [Отчеты об ошибках](#отчеты-об-ошибках)
- [Предложения по улучшению](#предложения-по-улучшению)

## 🚀 Начало работы

### 1. Fork репозитория

Нажмите кнопку "Fork" в правом верхнем углу страницы репозитория.

### 2. Clone форка

```bash
git clone https://github.com/ваш-username/modernsite.git
cd modernsite
```

### 3. Настройте upstream

```bash
git remote add upstream https://github.com/original-owner/modernsite.git
```

### 4. Установите зависимости

```bash
npm install
```

### 5. Создайте ветку

```bash
git checkout -b feature/your-feature-name
```

## 🔄 Процесс разработки

### 1. Синхронизация с upstream

Перед началом работы синхронизируйтесь с основным репозиторием:

```bash
git checkout main
git pull upstream main
git push origin main
```

### 2. Разработка

1. Создайте новую ветку для вашей фичи
2. Пишите код
3. Тестируйте изменения
4. Коммитьте изменения

### 3. Тестирование

Перед отправкой PR убедитесь, что:

```bash
# Проект собирается
npm run build

# Линтер не выдает ошибок
npm run lint

# Тесты проходят (если есть)
npm test

# Dev-сервер работает
npm start
```

### 4. Push и PR

```bash
git push origin feature/your-feature-name
```

Затем создайте Pull Request на GitHub.

## 📝 Стандарты кода

### TypeScript

#### Именование

✅ **Правильно**:
```typescript
// Классы - PascalCase
export class UserService {}
export class HomeComponent {}

// Переменные и функции - camelCase
const userName = 'John';
function getUserData() {}

// Константы - UPPER_SNAKE_CASE
const API_URL = 'https://api.example.com';

// Интерфейсы - PascalCase с префиксом I (опционально)
interface User {}
interface IUser {}

// Типы - PascalCase
type Status = 'active' | 'inactive';
```

❌ **Неправильно**:
```typescript
export class user_service {}  // snake_case для классов
const UserName = 'John';      // PascalCase для переменных
function GetUserData() {}     // PascalCase для функций
```

#### Типизация

✅ **Правильно**:
```typescript
function getUser(id: number): User {
  return users.find(u => u.id === id)!;
}

const items: Item[] = [];
```

❌ **Неправильно**:
```typescript
function getUser(id: any): any {  // Избегайте any
  return users.find(u => u.id === id);
}
```

### HTML

✅ **Правильно**:
```html
<!-- Используйте семантические теги -->
<header>
  <nav>
    <ul>
      <li><a href="/">Home</a></li>
    </ul>
  </nav>
</header>

<!-- Атрибуты в правильном порядке -->
<button
  type="button"
  class="btn btn-primary"
  (click)="handleClick()"
  [disabled]="isDisabled">
  Click me
</button>
```

❌ **Неправильно**:
```html
<!-- Избегайте div-супа -->
<div>
  <div>
    <div>
      <a href="/">Home</a>
    </div>
  </div>
</div>
```

### SCSS

✅ **Правильно**:
```scss
// BEM методология
.card {
  padding: 1rem;
  
  &__header {
    font-size: 1.5rem;
    
    &--highlighted {
      color: red;
    }
  }
  
  &__body {
    padding: 1rem;
  }
}

// Не более 3 уровней вложенности
.component {
  .element {
    .sub-element {
      // Максимум
    }
  }
}
```

❌ **Неправильно**:
```scss
// Слишком глубокая вложенность
.component {
  .element {
    .sub-element {
      .another {
        .and-another {
          // Слишком глубоко!
        }
      }
    }
  }
}
```

## 💬 Коммиты

### Формат коммитов

Используйте [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Типы коммитов

- **feat**: Новая функциональность
- **fix**: Исправление бага
- **docs**: Изменения в документации
- **style**: Форматирование кода (не влияет на логику)
- **refactor**: Рефакторинг кода
- **test**: Добавление или изменение тестов
- **chore**: Обновление зависимостей, конфигурации и т.д.
- **perf**: Улучшение производительности

### Примеры

✅ **Правильно**:
```bash
feat(header): add mobile menu animation
fix(contact-form): resolve email validation issue
docs(readme): update installation instructions
style(home): format code according to style guide
refactor(services): simplify API service
test(auth): add unit tests for auth guard
chore(deps): update Angular to v21
```

❌ **Неправильно**:
```bash
"updated stuff"
"fixed things"
"wip"
"."
```

### Правила коммитов

1. **Одна задача - один коммит**
2. **Описательное сообщение**
3. **Используйте императив**: "add" вместо "added"
4. **Начинайте с маленькой буквы**
5. **Без точки в конце**

## 🔃 Pull Requests

### Создание PR

1. **Название PR** должно быть описательным:
   ```
   feat: Add dark theme support
   fix: Resolve routing issue on mobile devices
   ```

2. **Описание PR** должно включать:
   - Что было сделано
   - Почему это необходимо
   - Как это тестировалось
   - Screenshots (если применимо)

### Шаблон PR

```markdown
## Описание
Краткое описание изменений

## Тип изменений
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Как это тестировалось?
Опишите тесты, которые вы провели

## Checklist
- [ ] Код следует стилю проекта
- [ ] Документация обновлена
- [ ] Тесты добавлены/обновлены
- [ ] Все тесты проходят
- [ ] Линтер не выдает ошибок
```

### Ревью кода

- Будьте открыты к фидбеку
- Отвечайте на комментарии
- Вносите запрошенные изменения
- Будьте терпеливы

## 🐛 Отчеты об ошибках

### Перед созданием отчета

1. Проверьте, не создан ли уже такой issue
2. Убедитесь, что это действительно баг, а не ожидаемое поведение
3. Попробуйте воспроизвести на чистой установке

### Шаблон отчета об ошибке

```markdown
## Описание
Четкое описание проблемы

## Шаги для воспроизведения
1. Перейдите на '...'
2. Кликните на '...'
3. Прокрутите до '...'
4. Увидите ошибку

## Ожидаемое поведение
Что должно было произойти

## Актуальное поведение
Что произошло на самом деле

## Screenshots
Если применимо

## Окружение
- OS: [например, Windows 10]
- Browser: [например, Chrome 120]
- Angular version: [например, 21.0.0]

## Дополнительная информация
Любая другая полезная информация
```

## 💡 Предложения по улучшению

### Шаблон предложения

```markdown
## Проблема
Описание текущей ситуации

## Предлагаемое решение
Как вы предлагаете это улучшить

## Альтернативы
Какие еще варианты вы рассматривали

## Дополнительная информация
Контекст, screenshots, примеры
```

## 📋 Что нужно помнить

### DO ✅

- Следуйте стилю кода проекта
- Пишите чистый, читаемый код
- Комментируйте сложную логику
- Обновляйте документацию
- Добавляйте тесты
- Тестируйте на разных устройствах
- Используйте TypeScript строго
- Делайте маленькие, фокусные PR

### DON'T ❌

- Не коммитьте закомментированный код
- Не оставляйте console.log в production коде
- Не используйте any без веской причины
- Не смешивайте несвязанные изменения в одном PR
- Не игнорируйте предупреждения линтера
- Не хардкодите значения (используйте константы)
- Не копируйте код (используйте DRY принцип)

## 🎨 Стиль кода

### EditorConfig

Убедитесь, что ваш редактор использует `.editorconfig`:

```ini
root = true

[*]
charset = utf-8
indent_style = space
indent_size = 2
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true
```

### Prettier (опционально)

Настройте Prettier для автоформатирования:

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "printWidth": 100
}
```

## 🧪 Тестирование

### Unit Tests

Пишите тесты для:
- Компонентов
- Сервисов
- Pipes
- Guards

```typescript
describe('MyComponent', () => {
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call service on init', () => {
    spyOn(service, 'getData');
    component.ngOnInit();
    expect(service.getData).toHaveBeenCalled();
  });
});
```

## 📚 Дополнительные ресурсы

- [Angular Style Guide](https://angular.dev/style-guide)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
- [Git Best Practices](https://git-scm.com/book/en/v2)
- [Code Review Best Practices](https://google.github.io/eng-practices/review/)

## 🙏 Спасибо!

Спасибо за то, что вносите вклад в ModernSite! Каждый вклад, будь то код, документация или отчет об ошибке, ценен.

## 📞 Контакты

Если у вас есть вопросы:
- Создайте issue на GitHub
- Свяжитесь с maintainers

---

**Happy Coding! 🚀**
