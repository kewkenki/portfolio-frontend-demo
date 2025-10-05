import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { trigger, transition, style, animate, state } from '@angular/animations';

import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

interface SkillItem {
  name: string;
  level: number;
  description: string;
}

interface ProjectItem {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  accent: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RevealOnScrollDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  animations: [
    trigger('fadeInUp', [
      state('hidden', style({ opacity: 0, transform: 'translateY(32px)' })),
      state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
      transition('hidden => visible', [animate('650ms cubic-bezier(0.21, 1.02, 0.73, 1)')]),
    ]),
    trigger('fadeIn', [
      state('hidden', style({ opacity: 0 })),
      state('visible', style({ opacity: 1 })),
      transition('hidden => visible', [animate('700ms ease-out')]),
    ]),
  ],
})
export class HomeComponent {
  readonly currentYear = new Date().getFullYear();
  readonly heroLinks = [
    { label: 'Projects', fragment: 'projects' },
    { label: 'Resume', href: 'https://example.com/resume.pdf', external: true },
  ];

  readonly highlights = [
    'UX-first mindset with a love for clean, accessible interfaces.',
    'Experience in building enterprise-grade Angular & .NET ecosystems.',
    'Continuous learner exploring micro frontends and performance tuning.',
  ];

  readonly skills: SkillItem[] = [
    {
      name: 'Angular',
      level: 92,
      description: 'Component-driven architecture, state management, and RxJS expertise.',
    },
    {
      name: 'TypeScript',
      level: 88,
      description: 'Strong typing strategies, generics, and scalable code organization.',
    },
    {
      name: '.NET',
      level: 76,
      description: 'RESTful APIs, clean architecture patterns, and Azure integrations.',
    },
    {
      name: 'SQL',
      level: 70,
      description: 'Query optimization, stored procedures, and data modeling.',
    },
  ];

  readonly projects: ProjectItem[] = [
    {
      title: 'Insight Analytics Dashboard',
      description:
        'Real-time analytics platform with interactive charts, dark mode, and granular RBAC.',
      tech: ['Angular', 'Nx', 'D3.js'],
      github: 'https://github.com/example/insight-dashboard',
      demo: 'https://demo.insight.dev',
      accent: 'from-sky-400/70 via-sky-500/40 to-cyan-400/70',
    },
    {
      title: 'DevOps Release Portal',
      description:
        'Streamlined release orchestration portal integrating pipelines, approvals, and audit logs.',
      tech: ['Angular', '.NET', 'Azure DevOps'],
      github: 'https://github.com/example/devops-portal',
      demo: 'https://portal.opsdemo.dev',
      accent: 'from-cyan-400/70 via-emerald-500/40 to-sky-400/70',
    },
    {
      title: 'Micro Frontend Toolkit',
      description:
        'Starter kit for modular micro frontend apps with shared design tokens and CI-ready setup.',
      tech: ['Angular', 'Module Federation', 'Tailwind'],
      github: 'https://github.com/example/mfe-toolkit',
      demo: 'https://toolkit.devflow.io',
      accent: 'from-emerald-400/70 via-sky-500/40 to-cyan-500/70',
    },
  ];

  readonly socials = [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/example',
      icon: 'ri-linkedin-box-line',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/example',
      icon: 'ri-github-line',
    },
  ];

  readonly contactForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  constructor(private readonly fb: FormBuilder) {}

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const { name, email, message } = this.contactForm.value;
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
  }
}
