# Документация компонентов

## 📦 Переиспользуемые компоненты

### HeaderComponent

**Селектор**: `<app-header>`

**Описание**: Компонент навигационной шапки сайта с адаптивным меню

**Функциональность**:
- Липкая позиция при прокрутке
- Адаптивное бургер-меню для мобильных устройств
- Подсветка активного пункта меню
- Анимация переходов

**Использование**:
```html
<app-header></app-header>
```

**Методы**:
- `toggleMenu()` - переключает состояние мобильного меню
- `closeMenu()` - закрывает мобильное меню

**Signals**:
- `isMenuOpen` - состояние открытия меню (boolean)

---

### FooterComponent

**Селектор**: `<app-footer>`

**Описание**: Подвал сайта с контактной информацией и ссылками

**Функциональность**:
- Многоколоночная структура
- Социальные сети
- Навигационные ссылки
- Контактная информация
- Текущий год (автоматически)

**Использование**:
```html
<app-footer></app-footer>
```

**Свойства**:
- `currentYear` - текущий год (number)

---

### HeroComponent

**Селектор**: `<app-hero>`

**Описание**: Hero-секция с главным баннером

**Функциональность**:
- Полноэкранный баннер с градиентом
- Анимированные декоративные элементы
- CTA кнопки
- Адаптивная типографика

**Использование**:
```html
<app-hero></app-hero>
```

**Кастомизация**:
Для изменения контента отредактируйте `hero.component.html`

---

### FeaturesComponent

**Селектор**: `<app-features>`

**Описание**: Секция с преимуществами компании

**Функциональность**:
- Grid layout с карточками
- Иконки с градиентами
- Hover эффекты
- Адаптивность

**Использование**:
```html
<app-features></app-features>
```

**Интерфейс Feature**:
```typescript
interface Feature {
  icon: string;
  title: string;
  description: string;
}
```

**Свойства**:
- `features` - массив преимуществ (Feature[])

**Добавление нового преимущества**:
```typescript
// В features.component.ts
features: Feature[] = [
  // ...existing features
  {
    icon: 'custom',
    title: 'Новое преимущество',
    description: 'Описание преимущества'
  }
];
```

Не забудьте добавить соответствующую иконку в шаблон.

---

### ServicesComponent

**Селектор**: `<app-services>`

**Описание**: Список услуг компании

**Функциональность**:
- Детальное описание услуг
- Списки функций
- Анимированные карточки
- Иконки для каждой услуги

**Использование**:
```html
<app-services></app-services>
```

**Интерфейс Service**:
```typescript
interface Service {
  title: string;
  description: string;
  features: string[];
  icon: string;
}
```

**Свойства**:
- `services` - массив услуг (Service[])

**Добавление новой услуги**:
```typescript
// В services.component.ts
services: Service[] = [
  // ...existing services
  {
    icon: 'custom',
    title: 'Новая услуга',
    description: 'Описание услуги',
    features: [
      'Функция 1',
      'Функция 2',
      'Функция 3'
    ]
  }
];
```

---

### ContactComponent

**Селектор**: `<app-contact>`

**Описание**: Контактная форма с валидацией

**Функциональность**:
- Реактивная форма
- Валидация всех полей
- Сообщения об ошибках
- Уведомление об успешной отправке
- Адаптивный layout

**Использование**:
```html
<app-contact></app-contact>
```

**Поля формы**:
- `name` - имя (обязательное, мин. 2 символа)
- `email` - email (обязательное, валидный формат)
- `phone` - телефон (обязательное, валидный формат)
- `subject` - тема обращения (обязательное)
- `message` - сообщение (обязательное, мин. 10 символов)

**Методы**:
- `onSubmit()` - обработка отправки формы

**Свойства**:
- `contactForm` - форма (FormGroup)
- `submitted` - флаг отправки (boolean)
- `success` - флаг успешной отправки (boolean)

**Интеграция с API**:
```typescript
// В contact.component.ts
onSubmit(): void {
  if (this.contactForm.invalid) return;

  this.http.post('/api/contact', this.contactForm.value)
    .subscribe({
      next: () => {
        this.success = true;
        this.contactForm.reset();
      },
      error: (error) => {
        console.error('Error:', error);
      }
    });
}
```

---

## 📄 Страницы (Pages)

### HomeComponent

**Путь**: `/`

**Описание**: Главная страница

**Компоненты**:
- HeroComponent
- FeaturesComponent
- ServicesComponent

**Использование**:
Роутинг настроен автоматически, компонент загружается лениво.

---

### AboutComponent

**Путь**: `/about`

**Описание**: Страница "О нас"

**Секции**:
- Hero секция
- История компании
- Статистика
- Ценности
- Команда

**Интерфейсы**:
```typescript
interface Stat {
  value: string;
  label: string;
}

interface TeamMember {
  name: string;
  position: string;
  image: string;
}
```

**Кастомизация**:
Редактируйте массивы `stats` и `team` в `about.component.ts`

---

### ServicesPageComponent

**Путь**: `/services`

**Описание**: Страница услуг

**Секции**:
- Hero секция
- Список услуг (ServicesComponent)
- CTA секция

---

### ContactPageComponent

**Путь**: `/contact`

**Описание**: Страница контактов

**Секции**:
- Hero секция
- Контактная форма (ContactComponent)

---

## 🎨 Стилизация компонентов

### Переменные SCSS

Создайте файл `_variables.scss`:
```scss
$primary-color: #667eea;
$secondary-color: #764ba2;
$accent-color: #fbbf24;
$text-color: #1a1a1a;
$bg-color: #f9fafb;

$spacing-xs: 0.5rem;
$spacing-sm: 1rem;
$spacing-md: 1.5rem;
$spacing-lg: 2rem;
$spacing-xl: 3rem;

$breakpoint-mobile: 480px;
$breakpoint-tablet: 768px;
$breakpoint-desktop: 1200px;
```

### Использование в компонентах

```scss
@import 'variables';

.my-component {
  background: $primary-color;
  padding: $spacing-md;
  
  @media (max-width: $breakpoint-tablet) {
    padding: $spacing-sm;
  }
}
```

---

## 🔧 Создание нового компонента

### 1. Используя Angular CLI

```bash
ng generate component components/my-component --standalone
```

### 2. Вручную

1. Создайте папку: `src/app/components/my-component/`

2. Создайте файлы:
   - `my-component.component.ts`
   - `my-component.component.html`
   - `my-component.component.scss`

3. Базовый шаблон компонента:

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-component.component.html',
  styleUrl: './my-component.component.scss'
})
export class MyComponent {
  // Ваш код
}
```

---

## 🧩 Композиция компонентов

### Передача данных (Input)

```typescript
// parent.component.ts
import { MyComponent } from './my-component/my-component.component';

@Component({
  selector: 'app-parent',
  imports: [MyComponent],
  template: `<app-my-component [data]="myData" />`
})
export class ParentComponent {
  myData = { title: 'Hello' };
}

// my-component.component.ts
@Component({
  selector: 'app-my-component',
  template: `<h1>{{ data.title }}</h1>`
})
export class MyComponent {
  @Input() data!: { title: string };
}
```

### События (Output)

```typescript
// my-component.component.ts
@Component({
  selector: 'app-my-component',
  template: `<button (click)="handleClick()">Click</button>`
})
export class MyComponent {
  @Output() clicked = new EventEmitter<void>();

  handleClick() {
    this.clicked.emit();
  }
}

// parent.component.ts
@Component({
  template: `<app-my-component (clicked)="onClicked()" />`
})
export class ParentComponent {
  onClicked() {
    console.log('Button clicked!');
  }
}
```

---

## 📱 Адаптивность компонентов

### Breakpoints

```scss
.component {
  // Mobile (default)
  padding: 1rem;
  
  // Tablet
  @media (min-width: 768px) {
    padding: 2rem;
  }
  
  // Desktop
  @media (min-width: 1200px) {
    padding: 3rem;
  }
}
```

### Grid Layout

```scss
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

---

## 🎭 Анимации

### CSS Animations

```scss
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animated {
  animation: fadeIn 0.6s ease;
}
```

### Angular Animations

```typescript
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  animations: [
    trigger('fadeIn', [
      state('void', style({ opacity: 0 })),
      transition(':enter', [
        animate('300ms ease-in', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class MyComponent {}
```

---

## 🧪 Тестирование компонентов

### Базовый тест

```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyComponent } from './my-component.component';

describe('MyComponent', () => {
  let component: MyComponent;
  let fixture: ComponentFixture<MyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(MyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display title', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('h1').textContent).toContain('My Title');
  });
});
```

---

## 📚 Дополнительные ресурсы

- [Angular Components Guide](https://angular.dev/guide/components)
- [Angular Material Components](https://material.angular.io/components)
- [Component Patterns](https://angular-patterns.netlify.app/)

---

**Совет**: Создавайте маленькие, переиспользуемые компоненты. Один компонент = одна ответственность.
