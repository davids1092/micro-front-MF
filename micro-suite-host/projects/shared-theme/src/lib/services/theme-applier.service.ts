import { Injectable } from '@angular/core';
import { ThemeColors } from '../models/theme.model';

@Injectable({
    providedIn: 'root'
})
export class ThemeApplierService {

    applyTheme(theme: ThemeColors): void {

        const root = document.documentElement;

        Object.entries(theme).forEach(([key, value]) => {
            const cssVar = this.toCssVariable(key);
            root.style.setProperty(cssVar, value);
        });
    }

    private toCssVariable(key: string): string {
        return `--${key.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}`;
    }
}
