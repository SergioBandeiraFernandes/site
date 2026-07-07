class   Carro{
    constructor(fabricante, modelo, ano, tipo, qtPortas){
        this.fabricante = fabricante;
        this.modelo = modelo;
        this.ano = ano;
        this.tipo = tipo;
        this.qtPortas = qtPortas;
    }

   mostrarDadosDoCarro()
   {
       console.log(`${this.fabricante} ${this.modelo}, ${this.ano} (${this.tipo}), ${this.qtPortas} portas`);
   }

   mostrarModelo()
   {
        console.log(`O modelo do carro é: ${this.modelo}`);
    }
}

const meuCarro = new Carro('Chevrolet', 'Onix', 2020, 'Hatch', 4);
meuCarro.mostrarDadosDoCarro();
meuCarro.mostrarModelo();