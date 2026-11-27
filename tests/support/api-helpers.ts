
import { APIRequestContext, expect } from "@playwright/test";

function autorizacao(token: string) {
    return { Authorization: `Bearer ${token}` };
}

export async function login(request: APIRequestContext,email: string,senha: string): Promise<string> {

    const resposta = await request.post('/api/auth/login', {
        data: { email, senha }
    });

    expect(resposta.status()).toBe(200);

    const dados = await resposta.json();

    return dados.token;
}

export async function apagarlivro(request: APIRequestContext,token: string,id: number): Promise<void> {

    const resposta = await request.delete(`/api/livros/${id}`, {headers: autorizacao(token)});

    expect(resposta.status()).toBe(204);
}

export async function apagarEmprestimo(request: APIRequestContext,token: string,id: number): Promise<void> {

    const resposta = await request.delete(`/api/emprestimos/${id}`, { headers: autorizacao(token) });

    expect(resposta.status()).toBe(204);
}