let vendedores = require("./mockup.vendedores");

const cadastrar = (matricula, nome, salario, comissao) => {
    let vendedor = {matricula, nome, salario, comissao};
    vendedores.push(vendedor);
};
const listar = () => {
    vendedores.forEach((vendedor, indice) => {console.log(indice, vendedor); });
};
const buscar = (busca) => {
    let resultado =[];

    vendedores.forEach((vendedor) => {
        if(JSON.stringify(vendedor).toLowerCase().includes(busca.toLowerCase())) {
            resultado.push(vendedor);
        }
    });

    //return.resultado;
    console.log(resultado);
};

const buscarm = (buscam) => {
    let resultado = []
    
    vendedores.forEach((vendedor) => {
        // if(JSON.stringify(vendedor.matricula).toLowerCase().includes(buscam.toLowerCase())){
        //     resultado.push(vendedor);
        // }
        if(vendedor.matricula == buscam) {
            resultado.push(vendedor);
        }
    });
    console.log(resultado);
};
const buscarn = (buscan) => {
    let resultado = []
    
    vendedores.forEach((vendedor) => {
        if(JSON.stringify(vendedor.nome).toLowerCase().includes(buscan.toLowerCase())){
            resultado.push(vendedor);
        }
    });
    console.log(resultado);
};

const excluir = (indice) => {
    vendedores.splice(indice, 1);
};

const excluirm = (matricula) => {
    vendedores.splice(matricula, 1); };
    

cadastrar(5, "Kaua Goncalves Barbosa", 4200, 6);
listar();
excluir(0);
buscar("3600");
buscarm(2);
buscarn("Bi");
excluirm(2);
listar();