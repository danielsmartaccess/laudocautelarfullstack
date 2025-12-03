import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LaudoStore } from '../../../../core/state/laudo.store';

/**
 * Página de listagem dos laudos cadastrados no sistema.
 */
@Component({
  selector: 'app-laudo-list-page',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './laudo-list.page.html',
  styleUrls: ['./laudo-list.page.css']
})
export class LaudoListPage implements OnInit {
  filtro = '';
  filtroAvancadoAberto = false;

  // Filtros avançados
  statusFiltro = '';
  inspetorFiltro = '';
  dataInicioFiltro = '';
  dataFimFiltro = '';
  ipaMinFiltro: number | undefined;
  ipaMaxFiltro: number | undefined;

  constructor(public store: LaudoStore) { }

  ngOnInit(): void {
    this.store.loadLaudos();
  }

  buscar() {
    const filters = {
      query: this.filtro || undefined,
      status: this.statusFiltro || undefined,
      inspetor: this.inspetorFiltro || undefined,
      dataInicio: this.dataInicioFiltro || undefined,
      dataFim: this.dataFimFiltro || undefined,
      ipaMin: this.ipaMinFiltro,
      ipaMax: this.ipaMaxFiltro,
    };

    this.store.updateFilter(this.filtro);
    this.store.loadLaudos(filters);
  }

  limparBusca() {
    this.filtro = '';
    this.statusFiltro = '';
    this.inspetorFiltro = '';
    this.dataInicioFiltro = '';
    this.dataFimFiltro = '';
    this.ipaMinFiltro = undefined;
    this.ipaMaxFiltro = undefined;
    this.buscar();
  }

  toggleFiltroAvancado() {
    this.filtroAvancadoAberto = !this.filtroAvancadoAberto;
  }

  excluir(id: number) {
    if (confirm('Deseja realmente excluir este laudo?')) {
      this.store.deleteLaudo(id);
    }
  }

  trackById = (_: number, item: any) => item.id;
}
