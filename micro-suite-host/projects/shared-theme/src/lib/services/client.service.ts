import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";

@Injectable({ providedIn: 'root' })
export class UserService {
    // BehaviorSubject guarda el valor actual y emite cambios
    private _user$ = new BehaviorSubject<any>(null);

    // Permite que otros se suscriban al usuario
    get user$(): Observable<any> {
        return this._user$.asObservable();
    }

    // Actualiza el usuario y notifica a todos los suscriptores
    setUser(user: any) {
        console.log('set', user)
        this._user$.next(user);
    }

    // Opcional: obtener el valor actual sin suscribirse
    get currentUser() {
        return this._user$.getValue();
    }
}
