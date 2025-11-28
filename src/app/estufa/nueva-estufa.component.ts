import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { EstufaService } from '../services/estufa.service';
import { CocinaService } from '../services/cocina.service';
import { Estufa } from '../models/estufa';
import { Cocina } from '../models/cocina';

@Component({
  selector: 'app-nueva-estufa',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './nueva-estufa.component.html',
  styleUrls: ['./nueva-estufa.component.css']
})
export class NuevaEstufaComponent implements OnInit {

  // Estufa base (sin cocina todavía)
  estufa: Estufa = {
    id: 0,
    descripcion: '',
    marca: '',
    modelo: '',
    potencia: 0,
    tipo: '',
    cocina: {
      id: 0,
      nombre: '',
      ubicacion: ''
    }
  };

  // id de cocina seleccionado en el <select>
  selectedCocinaId: number | null = null;

  // listado de cocinas para el combo
  cocinas: Cocina[] = [];

  mensaje = '';

  constructor(
    private estufaService: EstufaService,
    private cocinaService: CocinaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Cargamos las cocinas para el <select>
    this.cocinaService.getAll().subscribe(data => {
      this.cocinas = data;
    });
  }

  guardar(): void {
    if (
      !this.estufa.descripcion ||
      !this.estufa.marca ||
      !this.estufa.modelo ||
      !this.estufa.potencia ||
      !this.estufa.tipo ||
      !this.selectedCocinaId
    ) {
      this.mensaje = 'Todos los campos son obligatorios';
      return;
    }

    // Construimos el objeto que se va a enviar al backend
    const nuevaEstufa: Estufa = {
      ...this.estufa,
      cocina: { id: this.selectedCocinaId } as Cocina
    };

    this.estufaService.create(nuevaEstufa).subscribe({
      next: () => {
        alert('Estufa agregada con éxito');
        this.router.navigate(['/estufa']);
      },
      error: () => {
        this.mensaje = 'Error al guardar la estufa';
      }
    });
  }

  volver(): void {
    this.router.navigate(['/estufa']);
  }
}
