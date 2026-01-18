import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Required for @for and @if

@Component({
  selector: 'app-shop',
  standalone: true, // Use this if you aren't using AppModule
  imports: [CommonModule],
  templateUrl: './shop.html',
})
export class Shop implements OnInit {
  // Hardcoded data directly in the component
  plans = [
    {
      id: 1,
      name: 'Starter',
      price: 0,
      featured: false,
      features: ['Basic Support', '1 Project', 'Community Access'],
    },
    {
      id: 2,
      name: 'Professional',
      price: 29,
      featured: true,
      features: [
        'Priority Support',
        'Unlimited Projects',
        'Custom Analytics',
        'Team Collaboration',
      ],
    },
    {
      id: 3,
      name: 'Enterprise',
      price: 99,
      featured: false,
      features: [
        '24/7 Dedicated Support',
        'Unlimited Everything',
        'SSO & Security',
        'Custom Contract',
      ],
    },
  ];

  constructor() {}

  ngOnInit(): void {
    // No API call needed
    console.log('Displaying hardcoded plans');
  }
}
