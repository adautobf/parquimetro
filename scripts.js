class Parquimetro {
    #tempoPermanencia;
    #troco;

    constructor() {
        this.#tempoPermanencia = 0;
        this.#troco = 0;
    }

    definirTempo(valor) {
        this.#tempoPermanencia = 120;

        if (valor > 3) {

            this.#troco = valor - 3;

        } else if (valor == 3) {

            this.#troco = 0;

        } else if (valor < 3 && valor >= 1.75) {

            this.#tempoPermanencia = 60;
            this.#troco = valor - 1.75;

        } else if (valor < 1.75 && valor >= 1) {

            this.#tempoPermanencia = 30;
            this.#troco = valor - 1;

        } else {

            this.#tempoPermanencia = 0;
            this.#troco = 0;

        }
    }

    get tempoPermanencia() {
        return this.#tempoPermanencia;
    }

    get troco() {
        return this.#troco;
    }
}


class Estacionamento {
    #parquimetro;

    constructor(parquimetro) {
        this.#parquimetro = parquimetro;
    }

    definirTempo() {
        const valor = parseFloat(document.getElementById("valor").value);

        if (valor < 1) {
            this.mostraTempo("Valor Insuficiente!");
        } else {
            this.#parquimetro.definirTempo(valor);
            this.mostraTempo(this.#parquimetro.tempoPermanencia);
            this.mostraTroco(this.#parquimetro.troco);
        }

    }

    mostraTempo(minutos) {
        document.getElementById("tempo").textContent = `Tempo de Permanência: ${minutos} minutos`
        document.getElementById("valor").value = "";
    }

    mostraTroco(valor) {
        document.getElementById("troco").textContent = `Troco R$ ${valor.toFixed(2)}`;
    }
}

const parq = new Parquimetro();
const esta = new Estacionamento(parq);
