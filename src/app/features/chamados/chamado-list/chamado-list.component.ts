import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Chamado } from '../models/chamado.model';
import { ChamadoService } from '../services/chamado.service';

@Component({
  selector: 'app-chamado-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './chamado-list.component.html',
  styleUrl: './chamado-list.component.css'
})
export class ChamadoListComponent implements OnInit {
  chamados: Chamado[] = [];
  carregando = false;
  erro = '';

  constructor(private chamadoService: ChamadoService) {}

  ngOnInit(): void {
    this.carregarChamados();
  }

  carregarChamados(): void {
    this.carregando = true;
    this.erro = '';

    this.chamadoService.listar().subscribe({
      next: (dados) => {
        this.chamados = dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Erro ao carregar chamados. Verifique se o backend Spring está rodando e se o CORS foi configurado.';
        this.carregando = false;
      }
    });
  }

  deletarChamado(id: number): void {
    const confirmou = confirm('Deseja realmente deletar este chamado?');

    if (!confirmou) {
      return;
    }

    this.chamadoService.deletar(id).subscribe({
      next: () => this.carregarChamados(),
      error: () => alert('Erro ao deletar chamado.')
    });
  }
}
