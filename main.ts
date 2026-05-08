// ======================================================
// SRP - Single Responsibility Principle
// A responsabilidade de persistência foi separada
// da classe Pedido.
// ======================================================

// ======================================================
// DIP - Dependency Inversion Principle
// O repositório depende de abstrações e não
// diretamente do MySQL.
// ======================================================
interface IBancoDeDados {

    salvar(dados: any): void;
}

class BancoDeDadosMySQL implements IBancoDeDados {
    salvar(dados: any): void {
        console.log("Salvando dados no MySQL...");
    }
}

// ======================================================
// ISP - Interface Segregation Principle
// Interfaces menores evitam que classes implementem
// métodos desnecessários.
// ======================================================
interface IProcessarPagamento {

    processarPagamento(): void;

}

// ======================================================
// ISP - Interface Segregation Principle
// Interfaces menores evitam que classes implementem
// métodos desnecessários.
// ======================================================
interface IGerarNotaFiscal {

    gerarNotaFiscal(): void;

}

// ======================================================
// ISP - Interface Segregation Principle
// Interfaces menores evitam que classes implementem
// métodos desnecessários.
// ======================================================
interface IImprimirEtiqueta {

    imprimirEtiquetaFisica(): void;

}


// ======================================================
// OCP - Open/Closed Principle
// Novos descontos podem ser criados sem alterar
// a classe Pedido.
// ======================================================
interface Desconto {

    calcular(valor: number): number;

}


// Desconto VIP
class DescontoVIP implements Desconto {

    calcular(valor: number): number {
        return valor * 0.20;
    }

}


// Desconto Estudante
class DescontoEstudante implements Desconto {

    calcular(valor: number): number {
        return valor * 0.10;
    }

}


// Sem desconto
class SemDesconto implements Desconto {

    calcular(valor: number): number {
        return 0;
    }

}

// ======================================================
// Classe principal do pedido
// Responsável apenas pelas regras do pedido.
// ======================================================
class Pedido {
    public valorTotal: number;
    private desconto: Desconto;

    constructor(valorTotal: number, desconto: Desconto ) {
        this.valorTotal = valorTotal;
        this.desconto = desconto;
    }

    calcularDesconto(): number {
        
        return this.desconto.calcular(this.valorTotal);
    }
    calcularFrete(): number {
        return 15;
    }
}


// ======================================================
// SRP - Single Responsibility Principle
// A persistência do pedido foi separada da classe Pedido.
// ======================================================    
class PedidoRepository {

    private banco: IBancoDeDados;

    constructor(banco: IBancoDeDados) {

        this.banco = banco;

    }

    salvar(pedido: Pedido): void {

        this.banco.salvar(pedido);

    }

}


// ======================================================
// SRP - Single Responsibility Principle
// O envio de emails foi separado da classe Pedido.
// ======================================================
class EmailService{
    enviarEmailConfirmacao(): void {
        console.log("Enviando e-mail de confirmação para o cliente...");
    }
}

// ======================================================
// LSP - Liskov Substitution Principle
// Pedido digital não implementa comportamentos inválidos
// como impressão de etiqueta ou frete.
// ======================================================
class PedidoProdutoDigital extends Pedido implements IProcessarPagamento, IGerarNotaFiscal {
   

    processarPagamento(): void {
        console.log("Pagamento processado online.");
    }

    gerarNotaFiscal(): void {
        console.log("Nota fiscal digital gerada.");
    }

    
}

//fase de teste
const descontoVIP = new DescontoVIP();

const pedido = new PedidoProdutoDigital(
    1000,
    descontoVIP
);

console.log(
    "Desconto:",
    pedido.calcularDesconto()
);

const banco = new BancoDeDadosMySQL();

const repository = new PedidoRepository(banco);

repository.salvar(pedido);

const email = new EmailService();

email.enviarEmailConfirmacao();

pedido.processarPagamento();

pedido.gerarNotaFiscal();