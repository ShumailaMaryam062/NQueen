from flask import Flask, render_template, request, jsonify
import time

app = Flask(__name__)

class NQueensProblem:
    def __init__(self, n):
        self.n = n
        self.solutions = []
    
    def is_safe(self, board, row, col):
        # check if queen can be placed
        for i in range(row):
            if board[i] == col:
                return False
        
        # diagonal check
        for i in range(row):
            if board[i] - col == i - row:
                return False
            if board[i] - col == row - i:
                return False
        
        return True
    
    def solve(self, board, row):
        if row == self.n:
            self.solutions.append(board[:])
            return
        
        for col in range(self.n):
            if self.is_safe(board, row, col):
                board[row] = col
                self.solve(board, row + 1)
                board[row] = -1
    
    def find_solutions(self):
        board = [-1] * self.n
        self.solve(board, 0)
        return self.solutions
    
    def display(self, solution):
        """Convert solution to board display format"""
        board_display = []
        for row in range(self.n):
            board_row = []
            col = solution[row]
            for j in range(self.n):
                if j == col:
                    board_row.append('Q')
                else:
                    board_row.append(' ')
            board_display.append(board_row)
        return board_display


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/solve', methods=['POST'])
def solve():
    try:
        data = request.json
        n = int(data.get('n', 8))
        num_solutions = int(data.get('num_solutions', 5))
        
        # Validate input
        if n < 1:
            return jsonify({'error': 'Board size must be at least 1'}), 400
        
        if num_solutions < 1 or num_solutions > 100:
            return jsonify({'error': 'Number of solutions must be between 1 and 100'}), 400
        
        # Solve N-Queens
        t1 = time.time()
        prob = NQueensProblem(n)
        solutions = prob.find_solutions()
        t2 = time.time()
        
        # Prepare response
        limit = min(num_solutions, len(solutions))
        displayed_solutions = []
        
        for idx in range(limit):
            sol = solutions[idx]
            displayed_solutions.append({
                'index': idx + 1,
                'positions': sol,
                'board': prob.display(sol)
            })
        
        return jsonify({
            'success': True,
            'board_size': n,
            'total_solutions': len(solutions),
            'displayed_solutions': limit,
            'time_taken': f"{t2 - t1:.4f}",
            'solutions': displayed_solutions
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
