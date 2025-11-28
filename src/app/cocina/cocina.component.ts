import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { CocinaService } from '../services/cocina.service';
import { Cocina } from '../models/cocina';

@Component({
  selector: 'app-cocina',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cocina.component.html',
  styleUrls: ['./cocina.component.css']
})
export class CocinaComponent implements OnInit {

  cocinas: Cocina[] = [];

  constructor(
    private cocinaService: CocinaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cocinaService.getAll().subscribe(data => {
      console.log('Cocinas desde backend:', data);
      this.cocinas = data;
    });
  }

  verEstufas(id: number): void {
    this.router.navigate(['/cocina', id, 'estufas']);
  }

  nuevaCocina(): void {
    console.log("Redirigiendo a /cocina/nueva ...");
    this.router.navigate(['/cocina/nueva']);
  }

editarCocina(id: number) {
  console.log("Editando cocina con ID:", id);
 this.router.navigate(['cocina/editar', id]);

}


  eliminarCocina(id: number): void {
    if (confirm("¿Seguro que deseas eliminar esta cocina?")) {
      this.cocinaService.delete(id).subscribe(() => {
        alert("Cocina eliminada");
        this.ngOnInit(); // Recargar lista
      });
    }
  }
}
