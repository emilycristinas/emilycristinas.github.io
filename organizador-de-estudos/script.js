//Criação das variáveis que irei utilizar
let titulo_tarefa = document.querySelector("#tarefa");
let materia_tarefa = document.querySelector("#materia");
let descricao_tarefa = document.querySelector("#descricaotarefa");
let mensagem = document.querySelector("#mensagem");
let form_tarefa = document.querySelector("#formtarefa");
let lista_tarefas = document.querySelector("#listatarefas");
let aba_cadastrar = document.querySelector("#abacadastrar");
let aba_visualizar = document.querySelector("#abavisualizar");
let secao_cadastrar = document.querySelector("#cadastrartarefa");
let secao_tarefas = document.querySelector("#tarefascadastradas");


//Evento do submit do fomulário para Adicionar Tarefa
form_tarefa.addEventListener("submit", function (event){
    event.preventDefault();
    let titulo = titulo_tarefa.value;
    let materia = materia_tarefa.value;
    let descricao = descricao_tarefa.value;
    //Verificação do título vazio 
    if(titulo == ""){
        alert("O campo de título da tarefa está vazio. Por favor, preencha-o.");
    }
    //Verificação da matéria vazia
    else if(materia == ""){
        alert("O campo de matéria da tarefa está vazio. Por favor, preencha-o");
    }
    //Conclusão do evento
    else{
        //Mensagem de confirmação
        mensagem.textContent = "Tarefa cadastrada com sucesso!";
        //Criação da tarefa e do título
        let nova_tarefa = document.createElement("li");
        nova_tarefa.className = "tarefa";
        nova_tarefa.textContent = titulo;
        lista_tarefas.appendChild(nova_tarefa);
        //Matéria da tarefa
        let nova_materia = document.createElement("p");
        nova_materia.className = "tarefa-materia";
        nova_materia.textContent = "Matéria: " + materia;
        nova_tarefa.appendChild(nova_materia);
        //Descricao da tarefa
        let nova_descricao = document.createElement("p");
        nova_descricao.className = "tarefa-descricao";
        nova_descricao.textContent = "Descrição: " + descricao;
        nova_tarefa.appendChild(nova_descricao);
        //Status da tarefa
        let novo_status = document.createElement("p");
        novo_status.className = "tarefa-status";
        novo_status.textContent = "Status: Pendente";
        nova_tarefa.appendChild(novo_status);
        //Botão de conclusão
        let novo_botao = document.createElement("button");
        novo_botao.className = "tarefa-botao";
        novo_botao.textContent = "Marcar como concluída";
        nova_tarefa.appendChild(novo_botao);
        //Evento do botão
        novo_botao.addEventListener("click", function () {
            novo_status.textContent = "Status: Concluída";
        });
        //Limpeza do formulário
        titulo_tarefa.value = "";
        materia_tarefa.value = "";
        descricao_tarefa.value = "";
    }
});

aba_cadastrar.addEventListener("click", function (){
    secao_cadastrar.hidden = false;
    secao_tarefas.hidden = true;
});

aba_visualizar.addEventListener("click", function() {
    secao_cadastrar.hidden = true;
    secao_tarefas.hidden = false;
});
