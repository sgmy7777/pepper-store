# Best Practices для Angular разработки

## 🎯 Angular Best Practices

### 1. Standalone Components

✅ **Правильно**:
```typescript
@Component({
  selector: 'app-my-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './my-component.html'
})
export class MyComponent {}
```

❌ **Неправильно**:
```typescript
// Избегайте использования NgModules в новых проектах
@NgModule({
  declarations: [MyComponent],
  imports: [CommonModule]
})
export class MyModule {}
```

### 2. Signals для реактивности

✅ **Правильно**:
```typescript
export class CounterComponent {
  count = signal(0);
  doubleCount = computed(() => this.count() * 2);

  increment() {
    this.count.update(value => value + 1);
  }
}
```

❌ **Неправильно**:
```typescript
export class CounterComponent {
  count = 0;  // Не реактивно

  increment() {
    this.count++;
  }
}
```

### 3. OnPush Change Detection

✅ **Правильно**:
```typescript
@Component({
  selector: 'app-my-component',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `...`
})
export class MyComponent {}
```

### 4. TrackBy для списков

✅ **Правильно**:
```typescript
export class ListComponent {
  items = signal<Item[]>([]);

  trackById(index: number, item: Item): number {
    return item.id;
  }
}
```

```html
<div *ngFor="let item of items(); trackBy: trackById">
  {{ item.name }}
</div>
```

❌ **Неправильно**:
```html
<div *ngFor="let item of items()">
  {{ item.name }}
</div>
```

### 5. Async/Await вместо subscribe

✅ **Правильно**:
```typescript
async loadData() {
  try {
    this.data.set(await firstValueFrom(this.service.getData()));
  } catch (error) {
    console.error('Error loading data:', error);
  }
}
```

❌ **Неправильно**:
```typescript
loadData() {
  this.service.getData().subscribe(data => {
    this.data = data;
  }, error => {
    console.error(error);
  });
}
```

### 6. Destroy Subject для отписки

✅ **Правильно**:
```typescript
export class MyComponent implements OnDestroy {
  private destroy$ = new Subject<void>();

  ngOnInit() {
    this.service.getData()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        // handle data
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
```

### 7. Строгая типизация

✅ **Правильно**:
```typescript
interface User {
  id: number;
  name: string;
  email: string;
}

export class UserService {
  getUser(id: number): Observable<User> {
    return this.http.get<User>(`/api/users/${id}`);
  }
}
```

❌ **Неправильно**:
```typescript
export class UserService {
  getUser(id: any): Observable<any> {
    return this.http.get(`/api/users/${id}`);
  }
}
```

### 8. Lazy Loading

✅ **Правильно**:
```typescript
export const routes: Routes = [
  {
    path: 'admin',
    loadComponent: () => import('./admin/admin.component')
      .then(m => m.AdminComponent)
  }
];
```

❌ **Неправильно**:
```typescript
import { AdminComponent } from './admin/admin.component';

export const routes: Routes = [
  { path: 'admin', component: AdminComponent }
];
```

## 🎨 CSS/SCSS Best Practices

### 1. BEM Методология

✅ **Правильно**:
```scss
.card {
  &__header {
    padding: 1rem;
    
    &--highlighted {
      background: yellow;
    }
  }
  
  &__body {
    padding: 1rem;
  }
  
  &--large {
    width: 100%;
  }
}
```

### 2. SCSS Переменные

✅ **Правильно**:
```scss
// _variables.scss
$primary-color: #667eea;
$secondary-color: #764ba2;
$spacing-unit: 1rem;

.button {
  background: $primary-color;
  padding: $spacing-unit;
}
```

### 3. Вложенность не более 3 уровней

✅ **Правильно**:
```scss
.nav {
  &__list {
    &__item {
      // Максимум 3 уровня
    }
  }
}
```

❌ **Неправильно**:
```scss
.nav {
  .list {
    .item {
      .link {
        .icon {
          // Слишком глубокая вложенность
        }
      }
    }
  }
}
```

### 4. Mobile First

✅ **Правильно**:
```scss
.container {
  width: 100%;
  
  @media (min-width: 768px) {
    width: 750px;
  }
  
  @media (min-width: 1200px) {
    width: 1170px;
  }
}
```

## 🔧 TypeScript Best Practices

### 1. Интерфейсы вместо типов для объектов

✅ **Правильно**:
```typescript
interface User {
  id: number;
  name: string;
}
```

✅ **Также хорошо** (для union types):
```typescript
type Status = 'pending' | 'success' | 'error';
```

### 2. Readonly для неизменяемых данных

✅ **Правильно**:
```typescript
interface Config {
  readonly apiUrl: string;
  readonly timeout: number;
}
```

### 3. Enum для констант

✅ **Правильно**:
```typescript
enum UserRole {
  Admin = 'ADMIN',
  User = 'USER',
  Guest = 'GUEST'
}
```

### 4. Null safety

✅ **Правильно**:
```typescript
function getUserName(user: User | null): string {
  return user?.name ?? 'Anonymous';
}
```

## 🏗️ Архитектура

### Структура папок

```
src/app/
├── components/          # Переиспользуемые UI компоненты
│   ├── header/
│   ├── footer/
│   └── button/
├── pages/              # Страницы (route components)
│   ├── home/
│   └── about/
├── shared/             # Общий код
│   ├── services/       # Сервисы
│   ├── models/         # Интерфейсы и типы
│   ├── pipes/          # Пайпы
│   ├── directives/     # Директивы
│   └── guards/         # Route guards
├── core/               # Синглтоны (опционально)
│   └── services/
└── features/           # Feature modules (опционально)
```

### Именование файлов

✅ **Правильно**:
- `user.service.ts`
- `user-profile.component.ts`
- `date-format.pipe.ts`
- `auth.guard.ts`
- `user.model.ts`

❌ **Неправильно**:
- `UserService.ts`
- `user_profile.component.ts`
- `DateFormatPipe.ts`

### Именование классов

✅ **Правильно**:
```typescript
export class UserService {}
export class UserProfileComponent {}
export class DateFormatPipe {}
export class AuthGuard {}
```

## 🔒 Безопасность

### 1. Sanitization

✅ **Правильно**:
```typescript
constructor(private sanitizer: DomSanitizer) {}

getSafeHtml(html: string) {
  return this.sanitizer.sanitize(SecurityContext.HTML, html);
}
```

### 2. Environment переменные

✅ **Правильно**:
```typescript
import { environment } from '../environments/environment';

export class ApiService {
  private apiUrl = environment.apiUrl;
}
```

❌ **Неправильно**:
```typescript
export class ApiService {
  private apiUrl = 'https://api.example.com'; // Хардкод
}
```

## ⚡ Производительность

### 1. Virtual Scrolling для больших списков

```typescript
import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-list',
  imports: [ScrollingModule],
  template: `
    <cdk-virtual-scroll-viewport itemSize="50">
      <div *cdkVirtualFor="let item of items">
        {{ item }}
      </div>
    </cdk-virtual-scroll-viewport>
  `
})
```

### 2. Debounce для поиска

```typescript
searchControl = new FormControl();

ngOnInit() {
  this.searchControl.valueChanges
    .pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(term => this.searchService.search(term))
    )
    .subscribe(results => {
      this.results.set(results);
    });
}
```

### 3. Мемоизация тяжелых вычислений

```typescript
export class DataComponent {
  private cache = new Map<string, any>();

  getProcessedData(id: string) {
    if (!this.cache.has(id)) {
      this.cache.set(id, this.expensiveOperation(id));
    }
    return this.cache.get(id);
  }
}
```

## 🧪 Тестирование

### Unit тесты

```typescript
describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UserService]
    });
    
    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should fetch users', () => {
    const mockUsers = [{ id: 1, name: 'John' }];
    
    service.getUsers().subscribe(users => {
      expect(users).toEqual(mockUsers);
    });
    
    const req = httpMock.expectOne('/api/users');
    expect(req.request.method).toBe('GET');
    req.flush(mockUsers);
  });

  afterEach(() => {
    httpMock.verify();
  });
});
```

## 📚 Документация кода

### JSDoc комментарии

```typescript
/**
 * Сервис для работы с пользователями
 * @description Предоставляет методы для CRUD операций с пользователями
 */
export class UserService {
  /**
   * Получает пользователя по ID
   * @param id - ID пользователя
   * @returns Observable с данными пользователя
   * @throws {Error} Если пользователь не найден
   */
  getUser(id: number): Observable<User> {
    return this.http.get<User>(`/api/users/${id}`);
  }
}
```

## 🔄 Git Best Practices

### Commit messages

✅ **Правильно**:
```
feat: add user authentication
fix: resolve routing issue on mobile
docs: update README with deployment instructions
style: format code according to style guide
refactor: simplify user service
test: add tests for auth guard
```

❌ **Неправильно**:
```
fixed stuff
updates
wip
asdfasdf
```

## 🎁 Полезные пакеты

### UI Components
- `@angular/material` - Material Design компоненты
- `ng-bootstrap` - Bootstrap компоненты
- `primeng` - Богатый набор UI компонентов

### Утилиты
- `date-fns` - Работа с датами
- `lodash-es` - Утилиты для работы с данными
- `rxjs` - Реактивное программирование

### Формы
- `@angular/forms` - Встроенные формы Angular
- `ngx-mask` - Маски для input полей

### State Management
- `@ngrx/store` - Redux для Angular
- `@ngrx/effects` - Side effects
- `akita` - Легковесный state management

### HTTP
- `@angular/common/http` - HTTP клиент
- `axios` - Альтернативный HTTP клиент

## 📖 Рекомендуемая литература

1. **Angular Documentation** - официальная документация
2. **Angular Style Guide** - официальный гайд по стилю
3. **TypeScript Handbook** - документация TypeScript
4. **RxJS Documentation** - документация RxJS
5. **Web.dev** - best practices для веб-разработки

## 🎓 Обучающие ресурсы

- Angular University
- Ultimate Courses (Todd Motto)
- Fireship.io
- Angular In Depth
- Stack Overflow
- GitHub Angular Issues

---

**Помните**: Лучшие практики меняются со временем. Следите за обновлениями Angular и адаптируйте свой код.
