import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Chamado, StatusChamado } from '../models/chamado.model';
import { ChamadoService } from '../services/chamado.service';

@Component({
  selector: 'app-chamado-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './chamado-detail.component.html',
  styleUrl: './chamado-detail.component.css'
})
export class ChamadoDetailComponent implements OnInit {
  chamado?: Chamado;
  erro = '';
  carregando = false;
  novoStatus: StatusChamado = 'ABERTO';

  statusDisponiveis: StatusChamado[] = [
    'ABERTO',
    'EM_ATENDIMENTO',
    'RESOLVIDO',
    'CANCELADO'
  ];

  constructor(
    private route: ActivatedRoute,
    private chamadoService: ChamadoService
  ) {}

  ngOnInit(): void {
    this.carregarChamado();
  }

  carregarChamado(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.carregando = true;
    this.erro = '';

    this.chamadoService.buscarPorId(id).subscribe({
      next: (dados) => {
        this.chamado = dados;
        this.novoStatus = dados.status;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Chamado não encontrado ou backend fora do ar.';
        this.carregando = false;
      }
    });
  }

  atualizarStatus(): void {
    if (!this.chamado) {
      return;
    }

    this.chamadoService.atualizarStatus(this.chamado.id, this.novoStatus).subscribe({
      next: (dados) => {
        this.chamado = dados;
        alert('Status atualizado com sucesso.');
      },
      error: () => alert('Erro ao atualizar status.')
    });
  }
}
