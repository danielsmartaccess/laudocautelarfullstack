import { Injectable, computed, signal } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { Laudo, LaudoDraft } from '../models/laudo.model';
import { LaudoService } from '../services/laudo.service';
import { NotificationService } from '../services/notification.service';

/**
 * Store responsável por centralizar o estado da tela de laudos.
 * Utiliza Angular Signals para refletir mudanças instantaneamente no template.
 */
@Injectable({ providedIn: 'root' })
export class LaudoStore {
  private readonly laudosSignal = signal<Laudo[]>([]);
  private readonly loadingSignal = signal(false);
  private readonly filterSignal = signal('');

  readonly laudos = computed(() => this.laudosSignal());
  readonly loading = computed(() => this.loadingSignal());
  readonly filtroAtual = computed(() => this.filterSignal());

  constructor(private laudoService: LaudoService, private notifier: NotificationService) { }

  loadLaudos(filters?: {
    query?: string;
    status?: string;
    inspetor?: string;
    dataInicio?: string;
    dataFim?: string;
    ipaMin?: number;
    ipaMax?: number;
  }) {
    this.loadingSignal.set(true);
    this.laudoService
      .listAll(filters)
      .pipe(finalize(() => this.loadingSignal.set(false)))
      .subscribe({
        next: (data) => this.laudosSignal.set(data),
        error: () => this.notifier.error('Erro ao listar laudos')
      });
  }

  saveLaudo(payload: LaudoDraft, id?: number, onSuccess?: (laudo: Laudo) => void) {
    const request = id ? this.laudoService.update(id, payload) : this.laudoService.create(payload);
    request.subscribe({
      next: (laudo) => {
        this.notifier.success('Laudo salvo com sucesso');
        this.loadLaudos();
        onSuccess?.(laudo);
      },
      error: () => this.notifier.error('Erro ao salvar laudo')
    });
  }

  deleteLaudo(id: number) {
    this.laudoService.delete(id).subscribe({
      next: () => {
        this.notifier.info('Laudo excluído');
        this.loadLaudos();
      },
      error: () => this.notifier.error('Não foi possível excluir o laudo')
    });
  }

  updateFilter(term: string) {
    this.filterSignal.set(term);
  }
}
