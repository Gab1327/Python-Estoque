## 📦 Sistema de Controle de Estoque
Um sistema web completo para controle de movimentação de estoque, desenvolvido com Python Flask e SQL Server.

## 🚀 Funcionalidades

1. ✅ Cadastro de Movimentações: Registre entradas e saídas de produtos

2. ✅ Controle por Usuário: Identifique quem fez cada movimentação

3. ✅ Visualização em Tempo Real: Consulte dados diretamente na interface web

4. ✅ Exclusão de Registros: Remova movimentações indevidas

5. ✅ Interface Responsiva: Funciona em desktop e mobile

6. ✅ Banco de Dados Robusto: Dados seguros no SQL Server

## 🛠️ Tecnologias Utilizadas

Backend: Python 3.13.3, Flask
Frontend: HTML5, CSS3, JavaScript
Banco de Dados: SQL Server Express
Conexão: pyodbc
Interface: Design responsivo com gradientes modernos

## 📋 Pré-requisitos

Python 3.13.3 ou superior
SQL Server Express instalado
SQL Server Management Studio (SSMS)
Navegador web 


## 🚀 Como usar
1. Inicie o servidor:
python app.py

2. Acesse o sistema
Abra o navegador e vá para: http://localhost:5000

3. Cadastre movimentações
Preencha o nome do usuário
Digite o nome do produto
Informe quantidades de entrada e/ou saída
Clique em "Cadastrar Movimentação"

4. Visualize os dados
Clique em "Ver Movimentações" para carregar a tabela
Use o botão "Excluir" para remover registros

## 📁 Estrutura do Projeto
Estoque/
│
├── app.py              # Servidor Flask principal
|
│
├── templates/
│   └── index.html      # Interface principal
│
├── static/
│   ├── style.css       # Estilos da aplicação
│   └── script.js       # Funcionalidades JavaScript
│
└── database.sql        # Script de criação do banco 


## 🛡️ Segurança
1. Conexão autenticada com SQL Server
2. Validação de dados no frontend e backend
3. Prepared statements para prevenir SQL Injection
4. Confirmação antes de excluir registros

## 📝 Melhorias Futuras
 Relatórios em PDF
 Gráficos de movimentação
 Backup automático do banco
 Sistema de login/usuários
 API REST completa
 Notificações por email
 Controle de estoque mínimo

 ## 👨‍💻 Desenvolvedor
Desenvolvido por Gabriel Borges
📧 Email: gabrielhenriqueborges4@gmail.com

## ⭐ Se este projeto te ajudou, deixe uma estrela no repositório! ⭐

