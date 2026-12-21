
import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';

// Dados da aplicação e credenciais.
const URL = "https://www.saucedemo.com/";
const INVENTORY_URL = URL + "inventory.html";

const USUARIO = "standard_user";
const SENHA = "secret_sauce";

// Função reutilizável para realizar login.
async function fazerLogin(
    page: Page,
    username: string = USUARIO,
    password: string = SENHA
) {
    await page.goto(URL);

    await page.getByPlaceholder("Username").fill(username);
    await page.getByPlaceholder("Password").fill(password);

    await page.getByRole("button", { name: "Login" }).click();
}


// 1. LOGIN

test.describe("Login", () => {

    test("Login válido", async ({ page }) => {

        await fazerLogin(page);

        await expect(page).toHaveURL(INVENTORY_URL);

        await expect(page.getByText("Products")).toBeVisible();

    });


    test("Login inválido", async ({ page }) => {

        await fazerLogin(page, "usuario_errado", "senha_errada");

        await expect(page.locator('[data-test="error"]'))
            .toBeVisible();

        await expect(page.locator('[data-test="error"]'))
            .toContainText("Username and password do not match");

    });

});


// 2. MENU HAMBURGER

test.describe("Menu Hamburger", () => {

    test.beforeEach(async ({ page }) => {
        await fazerLogin(page);
    });


    test("Abrir e fechar menu", async ({ page }) => {

        await page.getByRole("button", { name: "Open Menu" }).click();

        await expect(page.getByText("All Items")).toBeVisible();

        await page.getByRole("button", { name: "Close Menu" }).click();

        await expect(page.getByText("All Items")).toBeHidden();

    });

});


// 3. CATÁLOGO

test.describe("Catálogo", () => {

    test.beforeEach(async ({ page }) => {
        await fazerLogin(page);
    });


    test("Exibir produtos disponíveis", async ({ page }) => {

        await expect(page).toHaveURL(INVENTORY_URL);

        await expect(page.locator(".inventory_item")).toHaveCount(6);

    });

});


// 4. FILTRO

test.describe("Filtro", () => {

    test.beforeEach(async ({ page }) => {
        await fazerLogin(page);
    });


    test("Ordenar produtos de Z para A", async ({ page }) => {

        await page.locator(".product_sort_container").selectOption("za");

        const produtos = await page.locator(".inventory_item_name")
            .allTextContents();

        expect(produtos).toEqual(
            [...produtos].sort((a, b) => b.localeCompare(a))
        );

    });

});


// 5. CARRINHO

test.describe("Carrinho", () => {

    test.beforeEach(async ({ page }) => {
        await fazerLogin(page);
    });


    test("Adicionar produto ao carrinho", async ({ page }) => {

        await page.getByRole("button", { name: "Add to cart" }).first().click();

        await expect(page.locator(".shopping_cart_badge")).toHaveText("1");

        await page.locator(".shopping_cart_link").click();

        await expect(page).toHaveURL(/cart.html/);

        await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();

    });

});
