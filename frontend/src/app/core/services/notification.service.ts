import { Injectable, signal } from '@angular/core';

export type NotificationKind = 'success' | 'error' | 'info';

export interface NotificationMessage {
  id: number;
  kind: NotificationKind;
  text: string;
}

/** Serviço simples para exibir mensagens de feedback na interface. */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly messagesSignal = signal<NotificationMessage[]>([]);
  readonly messages = this.messagesSignal.asReadonly();

  push(kind: NotificationKind, text: string, timeoutMs = 4000) {
    const newMessage: NotificationMessage = {
      id: Date.now(),
      kind,
      text
    };
    this.messagesSignal.update((current) => [...current, newMessage]);
    setTimeout(() => this.dismiss(newMessage.id), timeoutMs);
  }

  success(text: string) {
    this.push('success', text);
  }

  error(text: string) {
    this.push('error', text, 6000);
  }

  info(text: string) {
    this.push('info', text);
  }

  dismiss(id: number) {
    this.messagesSignal.update((current) => current.filter((message) => message.id !== id));
  }
}
