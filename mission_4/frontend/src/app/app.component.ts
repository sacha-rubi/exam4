import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div style="max-width:900px;margin:30px auto;font-family:Arial,Helvetica,sans-serif;">
      <h1>Bank SPA — Comptes & Opérations</h1>
      <div style="display:flex;gap:20px;">
        <app-account-list (selectAccount)="onSelect($event)"></app-account-list>
        <app-account-detail [accountNumber]="selected"></app-account-detail>
      </div>
    </div>
  `
})
export class AppComponent {
  selected: string | null = null;
  onSelect(acc: string) { this.selected = acc; }
}
