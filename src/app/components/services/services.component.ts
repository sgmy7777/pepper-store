import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Service {
  title: string;
  description: string;
  features: string[];
  icon: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  services: Service[] = [
    {
      icon: 'web',
      title: 'Веб-разработка',
      description: 'Создаем современные веб-приложения с использованием передовых технологий.',
      features: ['Angular, React, Vue', 'Node.js, .NET', 'Progressive Web Apps', 'E-commerce решения']
    },
    {
      icon: 'mobile',
      title: 'Мобильные приложения',
      description: 'Разрабатываем нативные и кроссплатформенные мобильные приложения.',
      features: ['iOS и Android', 'React Native, Flutter', 'Интеграция с API', 'UI/UX дизайн']
    },
    {
      icon: 'design',
      title: 'Дизайн',
      description: 'Создаем привлекательные и функциональные дизайн-решения.',
      features: ['UI/UX Design', 'Прототипирование', 'Брендинг', 'Адаптивный дизайн']
    },
    {
      icon: 'consulting',
      title: 'Консалтинг',
      description: 'Помогаем выбрать оптимальные технологии и архитектуру для вашего проекта.',
      features: ['Техническая экспертиза', 'Анализ требований', 'Оптимизация процессов', 'Обучение команды']
    }
  ];
}
