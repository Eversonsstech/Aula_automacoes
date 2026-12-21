
import { Locator, Page } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly campoUsuario: Locator;
    readonly campoSenha: Locator;
    readonly botaoEntrar: Locator;
    readonly mensagemErro: Locator;

    constructor(page: Page) {

        this.page = page;

        this.campoUsuario = page.getByPlaceholder('Username');
        this.campoSenha = page.getByPlaceholder('Password');
        this.botaoEntrar = page.getByRole('button', { name: 'Login' });
        this.mensagemErro = page.getByTestId('error');

    }

    
    async abrir() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    
    async login(usuario: string, senha: string) {

        await this.campoUsuario.fill(usuario);
        await this.campoSenha.fill(senha);
        await this.botaoEntrar.click();

    }

    
    async obterMensagemErro() {
        return await this.mensagemErro.textContent();
    }

    async limparCampos() {

        await this.campoUsuario.clear();
        await this.campoSenha.clear();

    }

    async mensagemErroVisivel() {
        return await this.mensagemErro.isVisible();
    }

}
