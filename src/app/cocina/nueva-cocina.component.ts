import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CocinaService } from '../services/cocina.service';
import { FormsModule } from '@angular/forms';
import { Cocina } from '../models/cocina';

@Component({
  selector: 'app-nueva-cocina',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './nueva-cocina.component.html',
  styleUrls: []   
})
export class NuevaCocinaComponent {

  cocina: Cocina = {
    id: 0,
    nombre: '',
    ubicacion: ''
  };

  constructor(
    private cocinaService: CocinaService,
    private router: Router
  ) {}

  guardar(): void {
    this.cocinaService.create(this.cocina).subscribe(() => {
      this.router.navigate(['/cocina']);
    });
  }

  volver(): void {
    this.router.navigate(['/cocina']);
  }
}
