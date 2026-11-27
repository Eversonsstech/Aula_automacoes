export const admin = {
    email: "admin@biblioteca.com",
    senha: "Admin@123"
};

export const leitor = {
    email: "leitor@biblioteca.com",
    senha: "Leitor@123"
};

export function novolivro(qtd = 1) {
    return {
        titulo: "coller hoover",
        autor: "jair messias",
        isbn: String(Date.now()).slice(-13),
        anoPublicacao: 2020,
        quantidade: qtd
    };
}