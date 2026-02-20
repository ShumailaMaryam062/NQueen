document.addEventListener('DOMContentLoaded', function() {
    const solveBtn = document.getElementById('solveBtn');
    const boardSizeInput = document.getElementById('boardSize');
    const numSolutionsInput = document.getElementById('numSolutions');
    const loadingIndicator = document.getElementById('loadingIndicator');
    const errorContainer = document.getElementById('errorContainer');
    const resultsSection = document.getElementById('resultsSection');
    const solutionsContainer = document.getElementById('solutionsContainer');

    // Create floating particles
    createParticles();

    // Event Listeners
    solveBtn.addEventListener('click', solveProblem);
    boardSizeInput.addEventListener('keypress', (e) => e.key === 'Enter' && solveProblem());
    numSolutionsInput.addEventListener('keypress', (e) => e.key === 'Enter' && solveProblem());

    // Preset buttons
    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            boardSizeInput.value = btn.dataset.size;
            // Add visual feedback
            boardSizeInput.style.borderColor = 'var(--secondary-color)';
            setTimeout(() => {
                boardSizeInput.style.borderColor = '';
            }, 500);
        });
    });

    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;
        
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (15 + Math.random() * 10) + 's';
            particlesContainer.appendChild(particle);
        }
    }

    async function solveProblem() {
        const n = parseInt(boardSizeInput.value);
        const numSolutions = parseInt(numSolutionsInput.value);

        // Validation
        if (isNaN(n) || n < 1) {
            showError('Board size must be at least 1');
            return;
        }

        if (isNaN(numSolutions) || numSolutions < 1 || numSolutions > 100) {
            showError('Number of solutions must be between 1 and 100');
            return;
        }

        // Clear previous results and errors
        errorContainer.classList.add('hidden');
        resultsSection.classList.add('hidden');
        solutionsContainer.innerHTML = '';

        // Show loading
        loadingIndicator.classList.remove('hidden');
        solveBtn.disabled = true;

        try {
            const response = await fetch('/solve', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    n: n,
                    num_solutions: numSolutions
                })
            });

            const data = await response.json();

            if (!response.ok) {
                showError(data.error || 'An error occurred');
                return;
            }

            displayResults(data);
        } catch (error) {
            showError('Failed to solve N-Queens: ' + error.message);
        } finally {
            loadingIndicator.classList.add('hidden');
            solveBtn.disabled = false;
        }
    }

    function displayResults(data) {
        // Update stats
        document.getElementById('statBoardSize').textContent = data.board_size;
        document.getElementById('statTotalSolutions').textContent = data.total_solutions;
        document.getElementById('statTime').textContent = data.time_taken + ' sec';
        
        // Update final time at bottom
        document.getElementById('finalTime').textContent = data.time_taken + ' seconds';

        // Display solutions
        data.solutions.forEach((solution, idx) => {
            const card = createSolutionCard(solution, data.board_size);
            solutionsContainer.appendChild(card);
            // Stagger animation
            card.style.animationDelay = (idx * 0.1) + 's';
        });

        resultsSection.classList.remove('hidden');
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function createSolutionCard(solution, boardSize) {
        const card = document.createElement('div');
        card.className = 'solution-card';

        const header = document.createElement('div');
        header.className = 'solution-header';
        header.textContent = `Solution ${solution.index}`;

        const content = document.createElement('div');
        content.className = 'solution-content';

        // Positions info
        const positionsInfo = document.createElement('div');
        positionsInfo.className = 'positions-info';
        positionsInfo.innerHTML = '<strong>Queen Positions (by row):</strong><br>' +
            solution.positions.map((col, row) => `Row ${row}: Column ${col}`).join('<br>');

        // Chessboard
        const chessboard = document.createElement('div');
        chessboard.className = 'chessboard';
        chessboard.style.gridTemplateColumns = `repeat(${boardSize}, 1fr)`;

        for (let row = 0; row < boardSize; row++) {
            for (let col = 0; col < boardSize; col++) {
                const square = document.createElement('div');
                square.className = 'board-square';
                
                // Alternating colors like real chessboard
                if ((row + col) % 2 === 0) {
                    square.classList.add('light');
                } else {
                    square.classList.add('dark');
                }

                if (solution.board[row][col] === 'Q') {
                    square.classList.add('queen');
                    square.textContent = '♛';
                }

                chessboard.appendChild(square);
            }
        }

        content.appendChild(positionsInfo);
        content.appendChild(chessboard);

        card.appendChild(header);
        card.appendChild(content);

        return card;
    }

    function showError(message) {
        errorContainer.textContent = '⚠️ ' + message;
        errorContainer.classList.remove('hidden');
        resultsSection.classList.add('hidden');
        errorContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
});
