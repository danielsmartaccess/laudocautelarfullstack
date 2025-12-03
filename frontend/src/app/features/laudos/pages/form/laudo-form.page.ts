import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LaudoService } from '../../../../core/services/laudo.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { Laudo, LaudoDraft } from '../../../../core/models/laudo.model';

@Component({
  selector: 'app-laudo-form-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './laudo-form.page.html',
  styleUrls: ['./laudo-form.page.css']
})
export class LaudoFormPage implements OnInit {
  laudo: LaudoDraft = this.getDefaultValues();
  isEdit = false;
  id?: number;
  selectedFiles: File[] = [];

  constructor(
    private laudoService: LaudoService,
    private route: ActivatedRoute,
    private router: Router,
    private notifier: NotificationService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam && idParam !== 'novo') {
      this.id = Number(idParam);
      this.isEdit = true;
      this.laudoService.getById(this.id).subscribe({
        next: (data: Laudo) => (this.laudo = { ...data }),
        error: () => this.notifier.error('Erro ao carregar laudo')
      });
    }
  }

  save() {
    if (this.isEdit && this.id) {
      this.laudoService.update(this.id, this.laudo).subscribe({
        next: (laudo) => this.handleSuccess(laudo.id),
        error: () => this.notifier.error('Erro ao atualizar laudo')
      });
    } else {
      this.laudoService.create(this.laudo).subscribe({
        next: (laudo) => this.handleSuccess(laudo.id),
        error: (err) => this.notifier.error(err.error?.erros?.[0] || 'Erro ao criar laudo')
      });
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;
    this.selectedFiles = Array.from(input.files);
  }

  private handleSuccess(laudoId: number) {
    if (this.selectedFiles.length > 0) {
      this.laudoService.uploadPhotos(laudoId, this.selectedFiles).subscribe({
        next: () => this.finishFlow(),
        error: () => {
          this.notifier.error('Laudo salvo, mas houve erro no upload das fotos');
          this.finishFlow();
        }
      });
    } else {
      this.finishFlow();
    }
  }

  private finishFlow() {
    this.notifier.success('Operação realizada com sucesso');
    this.router.navigate(['/laudos']);
  }

  private getDefaultValues(): LaudoDraft {
    return {
      crlvOk: 'Sim',
      historicoRisco: 'Não',
      longarinas: 'Íntegra',
      colunas: 'Íntegra',
      cortafogo: 'Original',
      colisaoGrave: 'Não',
      tonalidade: 'Não',
      vidrosOrig: 'Sim',
      faroisOrig: 'Sim',
      oxidacao: 'Não',
      carpetes: 'Íntegros',
      odor: 'Não',
      eletricoGeral: 'Ok',
      falhasObd: 'Não',
      consistenciaKm: 'Sim',
      airbags: 'Ativos',
      vazamentos: 'Não',
      pneus: 'Uniforme',
      suspensao: 'Ok',
      direcao: 'Normal',
      freios: 'Normal',
      sistemaEletrico: 'Ok',
      statusVeiculo: 'Sem restrições relevantes'
    };
  }
}
