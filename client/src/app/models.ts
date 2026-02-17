export interface User {
    id: number;
    username: string;
    role: 'General User' | 'Admin';
    details?: string;
}

export interface UserRecord {
    id: number;
    userId: number;
    data: string;
    accessLevel: string;
}

export interface AuthResponse {
    success: boolean;
    user: User;
    token: string;
}
