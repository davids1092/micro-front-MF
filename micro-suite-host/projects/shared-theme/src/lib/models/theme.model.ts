export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
    primaryColor: string;
    secondaryColor: string;
    tertiaryColor: string;
    backgroundColor: string;
    textColor: string;
}

export interface ClientTheme {
    light: ThemeColors;
    dark: ThemeColors;
}
export interface ClientUserData {
    logo: string;
    // futuro:
    // favicon?: string;
    // companyName?: string;
}
export interface Client {
    id: string;
    name?: string;
    theme: ClientTheme;
    data: ClientUserData
}
