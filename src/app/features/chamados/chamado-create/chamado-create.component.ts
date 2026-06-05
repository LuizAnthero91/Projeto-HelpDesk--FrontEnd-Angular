import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ChamadoRequest, PrioridadeChamado } from '../models/chamado.model';
import { ChamadoService } from '../services/chamado.service';

@Component({
  selector: 'app-chamado-create',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './chamado-create.component.html',
  styleUrl: './chamado-create.component.css'
})
export class ChamadoCreateComponent {
  salvando = false;

  chamado: ChamadoRequest = {
    titulo: '',
    descricao: '',
    solicitante: '',
    emailSolicitante: '',
    prioridade: 'MEDIA'
  };

  prioridades: PrioridadeChamado[] = ['BAIXA', 'MEDIA', 'ALTA', 'URGENTE'];

  constructor(
    private chamadoService: ChamadoService,
    private router: Router
  ) {}

  salvar(): void {
    this.salvando = true;

    this.chamadoService.criar(this.chamado).subscribe({
      next: () => {
        this.salvando = false;
        this.router.navigate(['/chamados']);
      },
      error: () => {
        this.salvando = false;
        alert('Erro ao criar chamado. Verifique o backend e o CORS.');
      }
    });
  }
}
