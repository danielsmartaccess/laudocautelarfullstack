import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LaudoService } from '../../services/laudo.service';
import { Laudo } from '../../models/laudo.model';

@Component({
    selector: 'app-laudo-form',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './laudo-form.component.html',
    styleUrls: ['./laudo-form.component.css']
})
export class LaudoFormComponent implements OnInit {
    laudo: Partial<Laudo> = {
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
    isEdit = false;
    id: number | null = null;
    selectedFiles: File[] = [];

    constructor(
        private laudoService: LaudoService,
        private route: ActivatedRoute,
        private router: Router
    ) { }

    ngOnInit(): void {
        const idParam = this.route.snapshot.paramMap.get('id');
        if (idParam && idParam !== 'novo') {
            this.id = +idParam;
            this.isEdit = true;
            this.laudoService.getById(this.id).subscribe({
                next: (data) => this.laudo = data,
                error: (err) => alert('Erro ao carregar laudo')
            });
        }
    }

    onFileSelected(event: any) {
        this.selectedFiles = Array.from(event.target.files);
    }

    save() {
        if (this.isEdit && this.id) {
            this.laudoService.update(this.id, this.laudo).subscribe({
                next: () => {
                    if (this.selectedFiles.length > 0) {
                        this.uploadFotos(this.id!);
                    } else {
                        this.router.navigate(['/laudos']);
                    }
                },
                error: (err) => alert('Erro ao atualizar')
            });
        } else {
            this.laudoService.create(this.laudo).subscribe({
                next: (created) => {
                    if (this.selectedFiles.length > 0) {
                        this.uploadFotos(created.id);
                    } else {
                        this.router.navigate(['/laudos']);
                    }
                },
                error: (err) => alert('Erro ao criar')
            });
        }
    }

    uploadFotos(id: number) {
        this.laudoService.uploadFotos(id, this.selectedFiles).subscribe({
            next: () => this.router.navigate(['/laudos']),
            error: (err) => {
                alert('Laudo salvo, mas erro ao enviar fotos');
                this.router.navigate(['/laudos']);
            }
        });
    }
}
