import { Component, OnInit } from '@angular/core';

interface Workflow {
  id: number;
  name: string;
  description: string;
  steps: string[];
  icon: string;
}

@Component({
  selector: 'app-workflows',
  templateUrl: './workflows.html',
  styleUrls: ['./workflows.css'],
})
export class WorkflowsComponent implements OnInit {
  workflows: Workflow[] = [
    {
      id: 1,
      name: 'Lead Qualification',
      description: 'Automatically screen and qualify incoming leads based on your criteria',
      icon: '🎯',
      steps: [
        'Capture lead information',
        'Score based on criteria',
        'Route to sales team',
        'Send follow-up',
      ],
    },
    {
      id: 2,
      name: 'Content Publishing',
      description: 'Generate and distribute content across multiple platforms seamlessly',
      icon: '📢',
      steps: ['Create content draft', 'Optimize for SEO', 'Schedule posts', 'Track engagement'],
    },
    {
      id: 3,
      name: 'Customer Onboarding',
      description: 'Guide new users through setup process with personalized assistance',
      icon: '🚀',
      steps: [
        'Send welcome email',
        'Account setup guide',
        'Feature walkthrough',
        'Schedule check-in call',
      ],
    },
    {
      id: 4,
      name: 'Data Processing',
      description: 'Extract valuable insights from raw data automatically and efficiently',
      icon: '📊',
      steps: ['Collect data sources', 'Clean and format', 'Analyze patterns', 'Generate reports'],
    },
    {
      id: 5,
      name: 'Support Ticketing',
      description: 'Intelligent routing and resolution of customer support requests',
      icon: '🎫',
      steps: [
        'Receive ticket',
        'Categorize issue',
        'Auto-resolve or escalate',
        'Customer follow-up',
      ],
    },
  ];

  constructor() {}

  ngOnInit(): void {}
}
