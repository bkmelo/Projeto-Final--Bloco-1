import  readlinesync = require("readline-sync");
import {colors} from './src/util/colors';
import {MaeProdutos} from './src/model/MaeProdutos'; 
import {FilhaProdutos} from "./src/model/FilhaProdutos";
import{ProdutoController} from './src/ProdutoController/ProdutoController';


export function main() {


    let controller: ProdutoController = new ProdutoController();

    let opcao, preco, quantidade, tipo , id :number;
    let nome, marca: string;

    console.log(colors.fg.greenstrong);
    console.log("================================================");
    console.log("   SEJA BEM-VINDA(O) AO LOJÃO DA BRUH  ");
    console.log(" Shampoo e Condicionador para todos os cabelos ");
    console.log("================================================");
    console.log(colors.reset);
 

    while(true){

        console.log(colors.bg.black, colors.fg.yellow,
                    "***************************************************");
        console.log("                                                   ");
        console.log("                  Menu Principal                   ");
        console.log("                                                   ");
        console.log("***************************************************");
        console.log("                                                   ");
        console.log("         1- Cadastrar Produtos                     ");
        console.log("         2- Listar todas os produtos               ");
        console.log("         3- Buscar produto por nome                ");
        console.log("         4- Atualizar produto                      ");
        console.log("         5- Apagar produto                         ");     
        console.log("         0- Sair                                   "); 
        console.log("                                                   ");
        console.log("***************************************************");
        console.log("                                                    ",
        colors.reset);
        
        console.log(" Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

            if (opcao == 0) {
                console.log(colors.fg.greenstrong,
                    "\nObrigada por usar o lojão da Bruh");
                sobre(); 
                console.log(colors.reset,"");
                process.exit(0);
            }

            switch (opcao){

                case 1: 
                     console.log(colors.fg.whitestrong,
                     "\n\nCadastrar Produtos\n\n", colors.reset);

                     id = readlinesync.questionInt('Digite o id do produto ');
                     nome = readlinesync.question('Digite o Nome do produto: ');
                     preco = readlinesync.questionFloat('\nDigite o preco do produto:(use ponto no lugar da virgula) ');
                     marca = readlinesync.question('\nDigite a marca do produto ');
                     quantidade = readlinesync.questionInt('Digite a quantidade do produto ');

                        tipo = 1;
                
                     controller.cadastrar (
                        new FilhaProdutos(nome,preco,tipo,marca,quantidade,id)
                     );

                     console.log(colors.fg.whitestrong,
                     "\n\nProduto Cadastrado com sucesso\n\n", colors.reset);

                     keyPress()
                     break;

                case 2: 
                     console.log(colors.fg.whitestrong,
                        "\n\nListar todos os produtos\n\n", colors.reset);
                        controller.listarTodos();
                    
                     keyPress()   
                     break;

                case 3: 
                     console.log (colors.fg.whitestrong,
                        "\n\nBuscar produto por Nome\n\n", colors.reset);

                        nome = readlinesync.question("Digite o nome do produto:");
                        controller.procurarPorNome(nome);
                        
                     keyPress()  
                     break;     

                case 4: 
                     console.log (colors.fg.whitestrong,
                        "\n\nAtualizar cadastro do produto\n\n", colors.reset);

                 id = readlinesync.questionInt('Digite o id do produto ');
                 nome = readlinesync.question("Digite o nome do produto: ");
                 preco = readlinesync.questionFloat('\nDigite o preco do produto: ');
                 marca = readlinesync.question('\nDigite a marca do produto ');
                 quantidade = readlinesync.questionInt('Digite a quantidade do produto ');

                 tipo=1;
                 
                 controller.atualizar(
                    new FilhaProdutos( nome, preco, tipo, marca, quantidade, id)
                 );
                 

                keyPress()
                break;
                    
                case 5: 
                     console.log (colors.fg.whitestrong,
                        "\n\nApagar um produto\n\n", colors.reset);
                     
                    nome = readlinesync.question("Digite o nome do produto");
            
                    controller.apagar(
                        new FilhaProdutos( nome, 0 , 0, "", 0,0 )
                    );

                     keyPress()   
                     break;

                

                default:
                     console.log (colors.fg.whitestrong,
                        "\n\nOpção Inválida!\n\n", colors.reset);

                     keyPress()   
                     break;
            
            }

            }

        }

    export function sobre(): void{
        console.log("\n***************************************************");
        console.log("Projeto Desenvolvido por:");
        console.log("Generation Brasil - generation@generation.org");
        console.log("github.com/conteudosGeneration");
        console.log("\n***************************************************");

    }

    function keyPress():void {
        console.log(colors.reset,"");
        console.log("\nPressione enter para continuar...");
        readlinesync.prompt();
    }

main();