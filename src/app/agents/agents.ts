import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Agent {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: 'active' | 'request';
  features: string[];
}

@Component({
  selector: 'app-agents',
  templateUrl: './agents.html',
  standalone: true,
  imports: [
    CommonModule, // <--- 2. Add to imports array
    RouterLink,
  ],
  styleUrls: ['./agents.css'],
})
export class AgentsComponent implements OnInit {
  agents: Agent[] = [
    {
      id: 'booking',
      name: 'Appointment Booking Agent',
      description:
        'Intelligent scheduling assistant that handles appointments 24/7 with natural conversation',
      icon: '📅',
      status: 'active',
      features: [
        'Natural language understanding',
        'Calendar integration & sync',
        'Automated reminders & confirmations',
        'Multi-timezone support',
        'Reschedule handling',
      ],
    },
    {
      id: 'blogging',
      name: 'AI Blogging Agent',
      description:
        'Creates engaging, SEO-optimized content tailored to your brand voice and audience',
      icon: '✍️',
      status: 'active',
      features: [
        'SEO optimization & keywords',
        'Content generation at scale',
        'Multi-platform publishing',
        'Tone & style customization',
        'Performance analytics',
      ],
    },
  ];

  constructor() {}

  ngOnInit(): void {}
}
