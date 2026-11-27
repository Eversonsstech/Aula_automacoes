
import { test, expect } from '@playwright/test';
import { login, apagarlivro } from '../support/api-helpers';
import { novolivro, admin } from '../support/dados';

let token: string;
let livroId: number;
let tituloLivro: string;

test.beforeEach(async ({ request }) => {

    token = await login(request, admin.email, admin.senha);

    tituloLivro = `Livro Teste ${Date.now()}`;

    const cadastro = await request.post('/api/livros', {
        headers: {
            Authorization: `Bearer ${token}`
        },
        data: {
            ...novolivro(1),
            titulo: tituloLivro
        }
    });

    expect(cadastro.status()).toBe(201);

    const livro = await cadastro.json();
    livroId = livro.id;
});

test('CT01 - Exibir livro criado pela API na listagem', async ({ page }) => {

    await page.addInitScript((token) => {
        localStorage.setItem('token', token);
        localStorage.setItem('usuario', JSON.stringify({
            nome: 'Administrador',
            email: 'admin@biblioteca.com',
            perfil: 'admin'
        }));
    }, token);

    await page.goto('/livros');

    await expect(page.getByTestId(`livro-linha-${livroId}`)).toBeVisible();

    await expect(page.getByTestId(`livro-titulo-${livroId}`)).toHaveText(tituloLivro);

    await expect(page.getByTestId(`livro-autor-${livroId}`)).toHaveText('jair messias');

    await expect(page.getByTestId(`livro-disponibilidade-${livroId}`)).toHaveText('Disponível');
});


test.afterEach(async ({ request }) => {

    if (livroId) {
        await apagarlivro(request, token, livroId);
        livroId = 0;
    }
});
