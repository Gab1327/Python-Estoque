 CREATE DATABASE CadastroEstoque; -- Nome do banco de dados

 CREATE TABLE MovimentacaoEstoque ( -- Tabela de movimentações
    ID int IDENTITY(1,1) PRIMARY KEY,
    NomeUsuario varchar(100) NOT NULL,
    NomeProduto varchar(100) NOT NULL,
    QuantidadeEntrada int DEFAULT 0,
    QuantidadeSaida int DEFAULT 0,
    DataMovimentacao datetime DEFAULT GETDATE()
);

SELECT -- Saída por produto
    NomeProduto,
    SUM(QuantidadeEntrada) as TotalEntrada,
    SUM(QuantidadeSaida) as TotalSaida,
    SUM(QuantidadeEntrada) - SUM(QuantidadeSaida) as Saldo
FROM MovimentacaoEstoque 
GROUP BY NomeProduto
ORDER BY NomeProduto;

SELECT -- Movimentação por usuário
    NomeUsuario,
    COUNT(*) as TotalMovimentacoes,
    SUM(QuantidadeEntrada) as TotalEntradas,
    SUM(QuantidadeSaida) as TotalSaidas
FROM MovimentacaoEstoque 
GROUP BY NomeUsuario
ORDER BY TotalMovimentacoes DESC;