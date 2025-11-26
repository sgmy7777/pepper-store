import { Component } from '@angular/core';
import { ServicesComponent as ServicesListComponent } from '../../components/services/services.component';

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [ServicesListComponent],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesPageComponent {}
