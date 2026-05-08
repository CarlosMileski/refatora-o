// 1. Classe de Banco de Dados Concreta
class BancoDeDadosMySQL {
    salvar(dados: any): void {
        console.log("Salvando dados no MySQL...");
    }
}

// 2. Interface de tarefas do pedido
interface ITarefasPedido {
    processarPagamento(): void;
    gerarNotaFiscal(): void;
    imprimirEtiquetaFisica(): void;
}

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

// 3. Classe principal de Pedido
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
    
class PedidoRepository{
    salvar(Pedido: Pedido): void{
        console.log("Salvando pedido no banco...")
    }
}


class EmailService{
    enviarEmailConfirmacao(): void {
        console.log("Enviando e-mail de confirmação para o cliente...");
    }
}

// 4. Implementação para produtos digitais
class PedidoProdutoDigital extends Pedido implements ITarefasPedido {
   
    calcularFrete(): number {
        throw new Error("Erro: Produtos digitais não possuem frete.");
    }

    processarPagamento(): void {
        console.log("Pagamento processado online.");
    }

    gerarNotaFiscal(): void {
        console.log("Nota fiscal digital gerada.");
    }

    imprimirEtiquetaFisica(): void {
        throw new Error("Erro: Não é possível imprimir etiqueta para produto digital.");
    }
}