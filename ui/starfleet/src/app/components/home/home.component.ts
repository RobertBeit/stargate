import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  cards = [
    {
      title: 'People Management',
      description: 'View and manage all personnel records in the system',
      icon: '👥',
      route: '/people',
      color: '#667eea'
    },
    {
      title: 'Astronaut Duties',
      description: 'Track astronaut assignments, ranks, and duty history',
      icon: '🚀',
      route: '/astronauts',
      color: '#764ba2'
    }
  ];
}