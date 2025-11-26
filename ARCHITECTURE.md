# 🏗️ Архитектура проекта ModernSite

## 📋 Обзор

ModernSite - это современное Single Page Application (SPA), построенное на Angular 21 с использованием последних возможностей фреймворка.

## 🎯 Архитектурные принципы

### 1. Standalone Components
Проект полностью построен на standalone компонентах, без использования NgModules. Это современный подход Angular, который:
- Упрощает структуру приложения
- Улучшает tree-shaking
- Ускоряет загрузку приложения
- Делает компоненты более независимыми

### 2. Lazy Loading
Все страницы загружаются лениво (lazy loading), что обеспечивает:
- Быструю начальную загрузку
- Меньший размер initial bundle
- Загрузку кода по требованию

### 3. Signals для реактивности
Использование Angular Signals вместо RxJS Subject/BehaviorSubject для простой реактивности:
- Меньше boilerplate кода
- Лучшая производительность
- Проще отлаживать

### 4. Reactive Forms
Для сложных форм используются Reactive Forms:
- Типобезопасность
- Легкая валидация
- Удобное тестирование

## 🗂️ Структура приложения

```
src/app/
├── components/              # Презентационные компоненты
│   ├── header/             # Навигация
│   ├── footer/             # Подвал
│   ├── hero/               # Hero секция
│   ├── features/           # Блок преимуществ
│   ├── services/           # Блок услуг
│   └── contact/            # Контактная форма
├── pages/                  # Страничные компоненты (умные)
│   ├── home/              # Главная страница
│   ├── about/             # О нас
│   ├── services/          # Страница услуг
│   └── contact/           # Страница контактов
├── shared/                # Общие ресурсы
│   ├── models/            # TypeScript интерфейсы
│   └── services/          # Общие сервисы
├── app.ts                 # Корневой компонент
├── app.routes.ts          # Конфигурация маршрутов
├── app.config.ts          # Конфигурация приложения
└── app.scss               # Стили корневого компонента
```

## 🧩 Типы компонентов

### Презентационные компоненты (Dumb/Presentational)
**Расположение**: `components/`

**Характеристики**:
- Получают данные через @Input
- Излучают события через @Output
- Не содержат бизнес-логику
- Переиспользуемые
- Легко тестируемые

**Примеры**:
- HeaderComponent
- FooterComponent
- HeroComponent
- FeaturesComponent

### Умные компоненты (Smart/Container)
**Расположение**: `pages/`

**Характеристики**:
- Содержат бизнес-логику
- Работают с сервисами
- Управляют состоянием
- Композируют презентационные компоненты
- Связаны с маршрутами

**Примеры**:
- HomeComponent
- AboutComponent
- ServicesPageComponent
- ContactPageComponent

## 🔄 Поток данных

```
User Action
    ↓
Component Event
    ↓
Service Call
    ↓
HTTP Request
    ↓
Backend API
    ↓
Response
    ↓
Service Processing
    ↓
Signal Update
    ↓
Component Re-render
    ↓
UI Update
```

## 🎨 Стилевая архитектура

### Глобальные стили
**Файл**: `src/styles.scss`

**Содержит**:
- Сброс стилей (reset)
- Глобальные классы
- Типографика
- Утилиты
- Анимации

### Компонентные стили
**Паттерн**: `component-name.component.scss`

**Особенности**:
- View Encapsulation по умолчанию
- BEM методология для именования
- SCSS переменные и миксины
- Media queries для адаптивности

### Структура SCSS файла

```scss
// 1. Импорты (если есть)
@import 'variables';

// 2. Основной блок компонента
.component-name {
  // Базовые стили
  display: flex;
  
  // 3. Элементы (BEM)
  &__element {
    padding: 1rem;
    
    // 4. Модификаторы
    &--modifier {
      color: red;
    }
  }
  
  // 5. Состояния
  &:hover {
    opacity: 0.8;
  }
  
  // 6. Media queries
  @media (max-width: 768px) {
    flex-direction: column;
  }
}
```

## 🛣️ Маршрутизация

### Конфигурация
**Файл**: `app.routes.ts`

```typescript
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component')
      .then(m => m.HomeComponent)
  },
  // ... другие маршруты
  {
    path: '**',
    redirectTo: ''
  }
];
```

### Особенности:
- Lazy loading для всех страниц
- Wildcard redirect для несуществующих маршрутов
- Возможность добавления guards
- Возможность добавления resolvers

## 🔧 Конфигурация приложения

**Файл**: `app.config.ts`

```typescript
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideClientHydration(),
    provideAnimationsAsync(),
    provideHttpClient(),
    // Другие провайдеры
  ]
};
```

## 📦 Управление состоянием

### Локальное состояние (Signals)
Для простых случаев используются Angular Signals:

```typescript
export class MyComponent {
  count = signal(0);
  items = signal<Item[]>([]);
  
  increment() {
    this.count.update(v => v + 1);
  }
}
```

### Computed Values
Для вычисляемых значений:

```typescript
export class MyComponent {
  count = signal(0);
  doubleCount = computed(() => this.count() * 2);
}
```

### Сервисы для общего состояния
Для состояния, общего между компонентами:

```typescript
@Injectable({ providedIn: 'root' })
export class StateService {
  private userSignal = signal<User | null>(null);
  
  user = this.userSignal.asReadonly();
  
  setUser(user: User) {
    this.userSignal.set(user);
  }
}
```

## 🌐 HTTP и API

### HttpClient
Все HTTP запросы через Angular HttpClient:

```typescript
@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}
  
  getData(): Observable<Data> {
    return this.http.get<Data>('/api/data');
  }
}
```

### Обработка ошибок
Централизованная обработка через interceptors:

```typescript
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      console.error('HTTP Error:', error);
      return throwError(() => error);
    })
  );
};
```

## 🎯 Паттерны проектирования

### 1. Component Composition
Сложные компоненты строятся из простых:

```typescript
@Component({
  template: `
    <app-header></app-header>
    <app-hero></app-hero>
    <app-features></app-features>
    <app-footer></app-footer>
  `
})
export class HomeComponent {}
```

### 2. Dependency Injection
Все зависимости инжектятся через конструктор:

```typescript
export class MyComponent {
  constructor(
    private service: MyService,
    private router: Router
  ) {}
}
```

### 3. Single Responsibility
Каждый компонент/сервис имеет одну ответственность:
- HeaderComponent - только навигация
- FooterComponent - только подвал
- ApiService - только HTTP запросы

### 4. DRY (Don't Repeat Yourself)
Общий код выносится в:
- Переиспользуемые компоненты
- Сервисы
- Утилиты
- Pipes
- Directives

## 🔐 Безопасность

### XSS Protection
Angular автоматически экранирует данные в шаблонах:

```html
<!-- Безопасно -->
<div>{{ userInput }}</div>

<!-- Опасно - только через DomSanitizer -->
<div [innerHTML]="userInput"></div>
```

### CSRF Protection
Для работы с API используйте CSRF tokens в interceptors.

### Content Security Policy
Настройте CSP headers на сервере.

## ⚡ Оптимизация производительности

### 1. Lazy Loading
Все страницы загружаются лениво

### 2. OnPush Change Detection
Для компонентов без частых изменений:

```typescript
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
```

### 3. TrackBy для списков
Оптимизация рендеринга списков:

```typescript
trackById(index: number, item: Item): number {
  return item.id;
}
```

### 4. Виртуальный скроллинг
Для больших списков используйте CDK Virtual Scrolling.

### 5. Мемоизация
Кэшируйте результаты дорогих вычислений.

## 🧪 Тестирование

### Unit Tests
Тесты для компонентов и сервисов:

```typescript
describe('MyComponent', () => {
  let component: MyComponent;
  let fixture: ComponentFixture<MyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(MyComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

### E2E Tests
Тесты пользовательских сценариев (опционально).

## 📊 Диаграммы

### Архитектура приложения

```
┌─────────────────────────────────────────┐
│          Browser (Client)               │
├─────────────────────────────────────────┤
│  ┌───────────────────────────────────┐  │
│  │      Angular Application          │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │  Components Layer           │  │  │
│  │  │  - Header                   │  │  │
│  │  │  - Pages                    │  │  │
│  │  │  - Footer                   │  │  │
│  │  └─────────────────────────────┘  │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │  Services Layer             │  │  │
│  │  │  - API Service              │  │  │
│  │  │  - State Service            │  │  │
│  │  └─────────────────────────────┘  │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │  Angular Core               │  │  │
│  │  │  - Router                   │  │  │
│  │  │  - HttpClient               │  │  │
│  │  │  - Forms                    │  │  │
│  │  └─────────────────────────────┘  │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
              │
              ↓ HTTP
┌─────────────────────────────────────────┐
│          Backend API (Optional)         │
└─────────────────────────────────────────┘
```

## 🔄 Жизненный цикл компонента

```
Constructor
    ↓
ngOnInit
    ↓
ngAfterViewInit
    ↓
[Changes & Updates]
    ↓
ngOnDestroy
```

## 📚 Дополнительные ресурсы

- [Angular Architecture Guide](https://angular.dev/guide/architecture)
- [Angular Style Guide](https://angular.dev/style-guide)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)

---

**Важно**: Эта архитектура может эволюционировать по мере роста проекта. Следуйте принципу YAGNI (You Aren't Gonna Need It) - не добавляйте сложность преждевременно.
