class Veiculo {
    constructor(fabricante, modelo, ano, tipo, qtPortas) {
        this.fabricante = fabricante;
        this.modelo = modelo;
        this.ano = ano;
        this.tipo = tipo;
        this.qtPortas = qtPortas;
    }

    mostrarDadosDoVeiculo() {
        console.log(`${this.fabricante} ${this.modelo}, ${this.ano} (${this.tipo}), ${this.qtPortas} portas`);

    }

    mostrarModelo() {
        console.log(`O modelo da moto é: ${this.modelo}`);
    }

    acelerar() {
        console.log("acelerando...");
    }
}

class Moto extends Veiculo {
    constructor(fabricante, modelo, ano, cilindrada) {
        super(fabricante, modelo, ano);
        this.cilindrada = cilindrada;
    }

    mostrarDadosDoVeiculo() {
        console.log(`${this.fabricante} ${this.modelo}, ${this.ano}, ${this.cilindrada}cc`);
    }

    mostrarModelo() {
        console.log(`O modelo da moto é: ${this.modelo}`);
    }

    acelerar() {
        console.log("acelerando...");
    }
}

class Carro extends Veiculo {
    constructor(fabricante, modelo, ano, tipo, qtPortas) {
        super(fabricante, modelo, ano, tipo, qtPortas);
    }

    mostrarDadosDoVeiculo() {
        console.log(`${this.fabricante} ${this.modelo}, ${this.ano} (${this.tipo}), ${this.qtPortas} portas`);

    }
}
const meuCarro = new Carro('Chevrolet', 'Onix', 2020, 'Hatch', 4);
const minhaMoto = new Moto('Honda', 'CG', 2020, 150);
minhaMoto.mostrarDadosDoVeiculo();
meuCarro.mostrarDadosDoVeiculo();
minhaMoto.mostrarModelo();
meuCarro.mostrarModelo();
meuCarro.acelerar();