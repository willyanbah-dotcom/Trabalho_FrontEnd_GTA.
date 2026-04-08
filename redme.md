Visão Geral do Projeto
O projeto é um site interativo e responsivo que funciona como um guia para o jogo GTA San Andreas. Ele foi desenvolvido utilizando as tecnologias base da web, aplicando os conceitos de HTML, CSS e JavaScript. Seguindo as regras do trabalho, tudo foi feito do zero em JavaScript puro (Vanilla), sem o uso de frameworks como React ou Angular.


1. HTML (O Esqueleto)
O HTML atua na estruturação do conteúdo. É ele que diz ao navegador onde estão os textos, as imagens e os botões. No nosso site, ele serve para:



Organização Semântica: Utilizamos tags apropriadas para cada tipo de conteúdo, como <header> para o topo, <main> para o conteúdo principal e <article> para os cards das dicas.



Interação Inicial: Usamos os elementos de formulário (<form>, <input>, <button>) para criar os campos da tela de login e a barra de pesquisa.



Acessibilidade: Incluímos o texto alternativo (alt) em todas as imagens do jogo para garantir acessibilidade.


2. CSS (A Maquiagem / O Visual)
O CSS é responsável pela estilização e apresentação visual da página. Ele pega o "esqueleto" do HTML e o transforma em um design agradável. No projeto, ele serve para:



Cores e Estilo: Aplicar o tema escuro com fontes brancas e detalhes em verde, garantindo o contraste adequado.



Organização dos Elementos: Utilizar modelos de layout flexíveis, como Flexbox e CSS Grid, para organizar os cards na tela perfeitamente alinhados.



Responsividade: Implementar regras de Media Queries para adaptar o layout a diferentes dispositivos , garantindo que o site funcione perfeitamente tanto no computador quanto na tela do celular.


3. JavaScript (O Cérebro / A Interatividade)
O JavaScript é a linguagem de programação que serve para adicionar interatividade e dinamismo à página. Sem ele, o site seria "morto" e nada aconteceria ao clicar nas coisas. Cumprimos o requisito de implementar três funcionalidades interativas:



Validação de Formulários: Ele "lê" a tela de login inicial e só libera o acesso ao site se o usuário digitar exatamente as credenciais definidas (teste@bah e tche).



Implementação de um Sistema de Busca: Ele monitora o que é digitado na barra de pesquisa no topo do site e oculta os cards que não correspondem à palavra procurada.



Manipulação do DOM (Modais): Ele identifica quando você clica em "Ler Dica Completa" ou no botão de fechar, modificando os elementos da página (o DOM) para fazer a janela com o texto oculto aparecer na tela.