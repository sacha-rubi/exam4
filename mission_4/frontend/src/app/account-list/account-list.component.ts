import { Component, OnInit } from '@angular/core';
import { AccountService } from '../../services/account.service';

@Component({
  selector: 'app-account-list',
  templateUrl: './account-list.component.html'
})
export class AccountListComponent implements OnInit {

  accounts: any[] = [];
  newAccount = {
    accountNumber: '',
    owner: '',
    balance: 0
  };

  constructor(private accountService: AccountService) {}

  ngOnInit(): void {
    this.loadAccounts();
  }

  loadAccounts(): void {
    this.accountService.getAccounts().subscribe({
      next: (data) => this.accounts = data,
      error: (err) => console.error('Erreur getAccounts', err)
    });
  }

  createAccount(): void {
    this.accountService.createAccount(this.newAccount).subscribe({
      next: () => {
        this.newAccount = { accountNumber: '', owner: '', balance: 0 };
        this.loadAccounts();
      },
      error: (err) => console.error('Erreur createAccount', err)
    });
  }
}
