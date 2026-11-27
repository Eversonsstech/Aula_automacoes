
import { test, expect } from '@playwright/test';

import {
    login,
    apagarlivro,
    apagarEmprestimo
} from '../support/api-helpers';

import { novolivro, admin, leitor } from '../support/dados';

let token: string;
let tokenLeitor: string;
let livroId: number;
let emprestimoId: number;


test.beforeEach(async ({ request }) => {

    token = await login(request, admin.email, admin.senha);

    const cadastro = await request.post('/api/livros', {
        headers: {
            Authorization: `Bearer ${token}`
        },
        data: novolivro(1)
    });

    expect(cadastro.status()).toBe(201);

    const livro = await cadastro.json();
    livroId = livro.id;
});


test('CT01 - Leitor realiza empréstimo pela tela', async ({ page, request }) => {


    tokenLeitor = await login(request, leitor.email, leitor.senha);


    await page.addInitScript((token) => {
        localStorage.setItem('token', token);

        localStorage.setItem('usuario', JSON.stringify({
            nome: 'Leitor',
            email: 'leitor@biblioteca.com',
            perfil: 'leitor'
        }));
    }, tokenLeitor);

   
    await page.goto(`/livros/${livroId}`);

    await page.getByTestId('botao-emprestar').click();


    await expect(page.getByTestId('mensagem-sucesso'))
        .toHaveText('Empréstimo realizado com sucesso');


    await expect(page.getByTestId('livro-disponibilidade'))
        .toHaveText('Indisponível');


    const resposta = await request.get('/api/emprestimos', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    expect(resposta.status()).toBe(200);

    const emprestimos = await resposta.json();

    const emprestimo = emprestimos.find(
        (item: { livroId: number }) => item.livroId === livroId
    );

    expect(emprestimo).toBeTruthy();

    emprestimoId = emprestimo.id;
});


test.afterEach(async ({ request }) => {

    if (emprestimoId) {
        await apagarEmprestimo(request, token, emprestimoId);
        emprestimoId = 0;
    }

    if (livroId) {
        await apagarlivro(request, token, livroId);
        livroId = 0;
    }
});
