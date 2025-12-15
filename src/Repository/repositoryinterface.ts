import { MaeProdutos } from "../model/MaeProdutos";


    export interface repositoryinterface{

        //CRUD da Conta

        procurarPorNome(nome:string):void;
        listarTodos(produto:MaeProdutos):void;
        cadastrar(produto:MaeProdutos):void;
        atualizar(produto:MaeProdutos):void; 
        apagar(produto:MaeProdutos):void; 

    }
    


     