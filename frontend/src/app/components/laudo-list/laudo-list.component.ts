import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LaudoService } from '../../services/laudo.service';
import { Laudo } from '../../models/laudo.model';

@Component({
    selector: 'app-laudo-list',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './laudo-list.component.html',
    styleUrls: ['./laudo-list.component.css']
})
export class LaudoListComponent implements OnInit {
    laudos: Laudo[] = [];

    constructor(private laudoService: LaudoService) { }

    ngOnInit(): void {
        this.loadLaudos();
    }

    loadLaudos() {
        this.laudoService.listAll().subscribe({
            next: (data) => this.laudos = data,
            error: (err) => console.error('Erro ao carregar laudos', err)
        });
    }

    deleteLaudo(id: number) {
        if (confirm('Tem certeza que deseja excluir este laudo?')) {
            this.laudoService.delete(id).subscribe({
                next: () => this.loadLaudos(),
                error: (err) => alert('Erro ao excluir laudo')
            });
        }
    }
}
