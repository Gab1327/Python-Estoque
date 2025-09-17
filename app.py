from flask import Flask, render_template, request, jsonify
import pyodbc
from datetime import datetime

app = Flask(__name__)

# Configuração do SQL Server
def get_connection():
    try:
        connection = pyodbc.connect(
            'DRIVER={ODBC Driver 17 for SQL Server};'
            'SERVER=WINDOWS\\SQLEXPRESS;'
            'DATABASE=CadastroEstoque;'
            'Trusted_Connection=yes;'
        )
        return connection
    except Exception as e:
        print(f"Erro na conexão: {e}")
        return None

# exibir o formulário
@app.route('/')
def index():
    return render_template('index.html')

# Rota para inserir dados no banco
@app.route('/cadastrar', methods=['POST'])
def cadastrar():
    try:
        # Pegar dados do formulário
        nome_usuario = request.json['nome_usuario']
        nome_produto = request.json['nome_produto']
        quantidade_entrada = int(request.json['quantidade_entrada']) if request.json['quantidade_entrada'] else 0
        quantidade_saida = int(request.json['quantidade_saida']) if request.json['quantidade_saida'] else 0
        
        # Conectar ao banco
        conn = get_connection()
        if conn is None:
            return jsonify({'success': False, 'message': 'Erro na conexão com o banco'})
        
        # Inserir no banco
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO MovimentacaoEstoque (NomeUsuario, NomeProduto, QuantidadeEntrada, QuantidadeSaida)
            VALUES (?, ?, ?, ?)
        """, nome_usuario, nome_produto, quantidade_entrada, quantidade_saida)
        
        conn.commit()
        cursor.close()
        conn.close()
        
        return jsonify({'success': True, 'message': 'Produto cadastrado com sucesso!'})
        
    except Exception as e:
        return jsonify({'success': False, 'message': f'Erro: {str(e)}'})

# Rota para buscar dados
@app.route('/estoque')
def ver_estoque():
    try:
        conn = get_connection()
        if conn is None:
            return jsonify({'success': False, 'message': 'Erro na conexão com o banco'})
        
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM MovimentacaoEstoque ORDER BY DataMovimentacao DESC")
        registros = cursor.fetchall()
        
        # Converter para formato JSON
        estoque = []
        for registro in registros:
            estoque.append({
                'id': registro[0],
                'usuario': registro[1],
                'produto': registro[2],
                'entrada': registro[3],
                'saida': registro[4],
                'data': registro[5].strftime('%d/%m/%Y %H:%M')
            })
        
        cursor.close()
        conn.close()
        
        return jsonify({'success': True, 'data': estoque})
        
    except Exception as e:
        return jsonify({'success': False, 'message': f'Erro: {str(e)}'})

# Rota para excluir registro
@app.route('/excluir/<int:id>', methods=['DELETE'])
def excluir_registro(id):
    try:
        conn = get_connection()
        if conn is None:
            return jsonify({'success': False, 'message': 'Erro na conexão com o banco'})
        
        cursor = conn.cursor()
        cursor.execute("DELETE FROM MovimentacaoEstoque WHERE ID = ?", id)
        
        if cursor.rowcount > 0:
            conn.commit()
            cursor.close()
            conn.close()
            return jsonify({'success': True, 'message': 'Registro excluído com sucesso!'})
        else:
            cursor.close()
            conn.close()
            return jsonify({'success': False, 'message': 'Registro não encontrado!'})
        
    except Exception as e:
        return jsonify({'success': False, 'message': f'Erro: {str(e)}'})

if __name__ == '__main__':
    app.run(debug=True)