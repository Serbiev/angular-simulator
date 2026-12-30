import { Component, inject } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { IUser } from '../interfaces/IUser';
import { UserService } from '../services/user.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserCardComponent } from '../user-card/user-card.component';
import { UserCreateComponent } from '../user-create/user-create.component';
import { UsersFilterComponent } from '../users-filter/users-filter.component';
import { PluralPipe } from '../pipes/plural.pipe';


@Component({
  selector: 'app-users-page',
  imports: [
    AsyncPipe,
    UserCardComponent,
    UserCreateComponent,
    UsersFilterComponent,
    PluralPipe,
  ],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.scss',
})
export class UsersPageComponent {

  private userService: UserService = inject(UserService);
  private searchSubject: BehaviorSubject<string> = new BehaviorSubject<string>('');
  users$: Observable<IUser[]> = this.userService.getUsers();

  filteredUsers$: Observable<IUser[]> = combineLatest([this.users$, this.searchSubject]).pipe(
    map(([users, search]: [IUser[], string]) => {
      return users.filter((user: IUser) => {
        return user.name.toLocaleLowerCase().includes(search);
      });
    }),
  );

  constructor() {
    this.userService.loadUsers()
      .pipe(takeUntilDestroyed())
      .subscribe();
  }

  onDeleteUser(id: number): void {
    this.userService.deleteUser(id);
  }

  onCreateUser(user: IUser): void {
    this.userService.addUser(user);
  }

  onSearchChange(value: string): void {
    this.searchSubject.next(value);
  }

}