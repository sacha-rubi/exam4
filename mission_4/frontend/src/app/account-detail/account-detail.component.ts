import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AccountService } from '../services/account.service';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-account-detail',
  template: `
    <div style="flex:1;border:1px solid #ddd;padding:16px;border-radius:6px;">
      <h3>Détails compte</h3>
      <div *ngIf="!accountNumber">Sélectionne un compte à gauche</div>

      <div *ngIf="account">
        <p><strong>{{account.accountNumber}}</strong> — {{account.owner}}</p>
        <p>Solde : {{account.balance | number:'1.0-2'}}</p>

        <h4>Ajouter opération</h4>
        <form [formGroup]="form" (ngSubmit)="submit()">
          <div>
            <label>Type</label>
            <select formControlName="type">
              <option value="deposit">Dépôt</option>
              <option value="withdrawal">Retrait</option>
              <option value="loan">Prêt</option>
            </select>
          </div>
          <div>
            <label>Montant</label>
            <input type="number" formControlName="amount" />
          </div>
          <div>
            <label>Note</label>
            <input type="text" formControlName="note" />
          </div>
          <button type="submit">Envoyer</button>
        </form>

        <h4>Opérations</h4>
        <table *ngIf="ops">
          <tr *ngFor="let o of ops">
            <td>{{o.date | date:'short'}}</td>
            <td>{{o.type}}</td>
            <td>{{o.amount | number:'1.0-2'}}</td>
            <td>{{o.note}}</td>
          </tr>
        </table>
      </div>
    </div>
  `
})
export class AccountDetailComponent implements OnChanges {
  @Input() accountNumber!: string | null;
  account: any | null = null;
  ops: any[] = [];
  form: FormGroup;

  constructor(private svc: AccountService, fb: FormBuilder) {
    this.form = fb.group({
      type: ['deposit'],
      amount: [0],
      note: ['']
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['accountNumber'] && this.accountNumber) {
      this.load();
    }
  }

  load() {
    if (!this.accountNumber) return;
    this.svc.getAccount(this.accountNumber).subscribe(a => {
      this.account = a;
      this.ops = a.operations || [];
    });
  }

  submit() {
    if (!this.accountNumber) return;
    const payload = {
      type: this.form.value.type,
      amount: Number(this.form.value.amount),
      note: this.form.value.note
    };
    this.svc.addOperation(this.accountNumber, payload).subscribe(() => {
      this.form.patchValue({ amount: 0, note: '' });
      this.load();
    }, err => {
      alert('Erreur: ' + JSON.stringify(err.error || err));
    });
  }
}
