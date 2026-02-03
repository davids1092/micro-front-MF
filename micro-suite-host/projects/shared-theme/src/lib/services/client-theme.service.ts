import { Injectable } from '@angular/core';
import { CLIENTS_MOCK } from '../mocks/clients.mock';
import { Client, ThemeColors, ThemeMode } from '../models/theme.model';

@Injectable({
    providedIn: 'root'
})
export class ClientThemeService {

    getThemeByClientId(
        clientId: string,
        mode: ThemeMode
    ): Client | null {

        const client: Client | undefined = CLIENTS_MOCK.find(
            c => c.id === clientId
        );

        if (!client) {
            console.warn(`[ClientThemeService] Cliente "${clientId}" no encontrado`);
            return null;
        }
        sessionStorage.setItem('client', clientId);
        sessionStorage.setItem('mode', mode);
        sessionStorage.setItem('user', JSON.stringify(client.data));
        console.log(client)
        return client;
    }

}
