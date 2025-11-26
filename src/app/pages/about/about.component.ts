import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  stats = [
    { value: '500+', label: 'Завершенных проектов' },
    { value: '200+', label: 'Довольных клиентов' },
    { value: '50+', label: 'Специалистов' },
    { value: '10+', label: 'Лет опыта' }
  ];

  team = [
    {
      name: 'Алексей Иванов',
      position: 'CEO & Founder',
      image: 'https://via.placeholder.com/300x300/667eea/ffffff?text=AI'
    },
    {
      name: 'Мария Петрова',
      position: 'Lead Designer',
      image: 'https://via.placeholder.com/300x300/f5576c/ffffff?text=MP'
    },
    {
      name: 'Дмитрий Сидоров',
      position: 'Tech Lead',
      image: 'https://via.placeholder.com/300x300/00f2fe/ffffff?text=DS'
    },
    {
      name: 'Елена Козлова',
      position: 'Project Manager',
      image: 'https://via.placeholder.com/300x300/38f9d7/ffffff?text=EK'
    }
  ];
}
