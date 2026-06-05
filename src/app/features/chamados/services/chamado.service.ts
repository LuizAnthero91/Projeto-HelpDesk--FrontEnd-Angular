import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Chamado,
  ChamadoRequest,
  PrioridadeChamado,
  StatusChamado
} from '../models/chamado.model';

@Injectable({
  providedIn: 'root'
})
export class ChamadoService {
  private readonly apiUrl = 'http://localhost:8080/api/chamados';

  constructor(private http: HttpClient) {}

  listar(): Observable<Chamado[]> {
    return this.http.get<Chamado[]>(this.apiUrl);
  }

  buscarPorId(id: number): Observable<Chamado> {
    return this.http.get<Chamado>(`${this.apiUrl}/${id}`);
  }

  criar(request: ChamadoRequest): Observable<Chamado> {
    return this.http.post<Chamado>(this.apiUrl, request);
  }

  atualizarStatus(id: number, status: StatusChamado): Observable<Chamado> {
    return this.http.patch<Chamado>(`${this.apiUrl}/${id}/status?status=${status}`, {});
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  listarPorPrioridade(prioridade: PrioridadeChamado): Observable<Chamado[]> {
    return this.http.get<Chamado[]>(`${this.apiUrl}?prioridade=${prioridade}`);
  }
}
