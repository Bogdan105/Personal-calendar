import type { AuthResponse, RegisterPayload } from "../types/api";
import type { User } from "../types/user";


export async function register(payload: RegisterPayload): Promise<AuthResponse> {
    const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    })
    
    const data = await response.json()

    if (!response.ok) {
        // MSW вернёт { message: '...' } при 409 — пробрасываем его наверх
        throw new Error(data?.message ?? 'Не удалось зарегистрироваться')
    }

    return data as AuthResponse
}