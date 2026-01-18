import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true, // Assuming standalone, remove if using NgModule
  imports: [CommonModule, RouterModule],
  templateUrl: './notfound.html',
  styleUrls: ['./notfound.css'],
})
export class Notfound {}
