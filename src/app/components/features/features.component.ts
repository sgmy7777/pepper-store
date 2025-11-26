import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.component.html',
  styleUrl: './features.component.scss'
})
export class FeaturesComponent {
  features: Feature[] = [
    {
      icon: 'code',
      title: 'Современные технологии',
      description: 'Используем новейшие технологии и фреймворки для создания быстрых и надежных приложений.'
    },
    {
      icon: 'responsive',
      title: 'Адаптивный дизайн',
      description: 'Все наши решения полностью адаптированы для работы на любых устройствах и экранах.'
    },
    {
      icon: 'performance',
      title: 'Высокая производительность',
      description: 'Оптимизируем каждый аспект приложения для обеспечения максимальной скорости работы.'
    },
    {
      icon: 'security',
      title: 'Безопасность',
      description: 'Применяем современные методы защиты данных и следуем лучшим практикам безопасности.'
    },
    {
      icon: 'support',
      title: 'Поддержка 24/7',
      description: 'Предоставляем круглосуточную техническую поддержку и сопровождение проектов.'
    },
    {
      icon: 'scalable',
      title: 'Масштабируемость',
      description: 'Создаем архитектуру, которая легко растет вместе с вашим бизнесом.'
    }
  ];
}
