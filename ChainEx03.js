// 1. Classe base
class Formulario {
    constructor() {
        this.proximo = null;
    }

    setProximo(proximo) {
        this.proximo = proximo;
    }

    validar(dados) {
        throw new Error("Método deve ser implementado nas subclasses");
    }
}

// 2. Etapas concretas
class ValidadorEmail extends Formulario {
    validar(dados) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!regex.test(dados.email)) {
            console.log("Erro: Email inválido!");
            return false;
        }

        console.log("Email válido.");
        if (this.proximo) return this.proximo.validar(dados);
        return true;
    }
}

class ValidadorSenha extends Formulario {
    validar(dados) {
        const senha = dados.senha;

        if (typeof senha !== "string") {
            console.log("Erro: senha deve ser uma string.");
            return false;
        }

        const temNumero = /\d/.test(senha);
        const temMaiuscula = /[A-Z]/.test(senha);
        const tamanhoMinimo = senha.length >= 8;

        if (!tamanhoMinimo || !temNumero || !temMaiuscula) {
            console.log("Erro: senha fraca. Deve ter pelo menos 8 caracteres, uma letra maiúscula e um número.");
            return false;
        }

        console.log("Senha válida.");
        if (this.proximo) return this.proximo.validar(dados);
        return true;
    }
}

class ValidadorUsername extends Formulario {
    validar(dados) {
        const listaUsuarios = ["adm", "user"];
        if (listaUsuarios.includes(dados.username)) {
            console.log("Erro: nome de usuário já existe.");
            return false;
        }

        console.log("Username válido.");
        if (this.proximo) return this.proximo.validar(dados);
        return true;
    }
}

// 3. Configurando a cadeia
const validadorEmail = new ValidadorEmail();
const validadorSenha = new ValidadorSenha();
const validadorUsername = new ValidadorUsername();

validadorEmail.setProximo(validadorSenha);
validadorSenha.setProximo(validadorUsername);

// 4. Testando o sistema
const dados = {
    email: "teste@exemplo.com",
    senha: "Senha123",
    username: "GUI"
};

/*
 const dados = {
     email: "teste", ERRO
     senha: "Senha123",
     username: "GUI"
 };
 */

/*
 const dados = {
     email: "teste@exemplo.com",
     senha: "enha123", ERRO
     username: "GUI"
 };
 */

/*
 const dados = {
     email: "teste@exemplo.com",
     senha: "Senha123",
     username: "adm" ERRO
 };
 */


validadorEmail.validar(dados);
