
import { test, expect } from '@playwright/test';

test('CT01 - Listar todos os livros', async ({ request }) => {

    const resposta = await request.get('/api/livros');

    expect(resposta.status()).toBe(200);

    const livros = await resposta.json();

    expect(Array.isArray(livros)).toBe(true);
    expect(livros.length).toBeGreaterThan(0);

});

test('CT02 - Consultar Dom Casmurro', async ({ request }) => {

    const resposta = await request.get('/api/livros/1');

    expect(resposta.status()).toBe(200);

    const livro = await resposta.json();

    expect(livro.titulo).toBe('Dom Casmurro');
    expect(livro.disponivel).toBe(true);

});

test('CT03 - Consultar livro inexistente', async ({ request }) => {

    const resposta = await request.get('/api/livros/9999');

    expect(resposta.status()).toBe(404);

    const erro = await resposta.json();

    expect(erro.status).toBe(404);
});
