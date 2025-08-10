import os
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('calculator.html')

@app.route('/calculate', methods=['POST'])
def calculate():
    data = request.get_json()
    expression = data.get('expression', '')
    try:
        result = eval(expression.replace('x', '*').replace('÷', '/'))
    except:
        result = 'Error'
    return jsonify({'result': result})

if __name__ == '__main__':
    port = int(os.environ.get("PORT", 8080))  # Cloud Run gives this port
    app.run(host='0.0.0.0', port=port)