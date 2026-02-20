# N-Queens Problem Solver

## Overview

A sophisticated, production-ready web application designed to solve the classic N-Queens problem using advanced backtracking algorithms. Built with Flask and featuring a modern, responsive user interface with professional dark-mode design principles.

**Developed by:** Shumaila Maryam  
**Year:** 2026

---

## 🎯 Key Features

### Algorithm & Computation
- **Backtracking Algorithm**: Efficient constraint satisfaction problem solver
- **Time Complexity**: O(N!) with optimized constraint checking
- **Space Complexity**: O(N) for recursive depth
- **Support**: Unlimited board sizes (tested up to 16×16)

### User Interface
- **Modern Design**: Premium dark theme with gradient accents (Indigo & Cyan)
- **Interactive Elements**: Real-time computation with animated feedback
- **Responsive Layout**: Seamless experience across all devices (desktop, tablet, mobile)
- **Accessibility**: WCAG compliant color contrast and semantic HTML

### Functional Capabilities
- **Dynamic Configuration**: Input any board size (N ≥ 1)
- **Batch Processing**: Display up to 100 solutions simultaneously
- **Visual Chessboard**: Interactive grid with queen position indicators
- **Performance Metrics**: Real-time computation timing and solution statistics

---

## 📋 Technical Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Backend** | Python/Flask | 2.3.3 |
| **Server** | Werkzeug | 2.3.7 |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript | ES6+ |
| **Styling** | Custom CSS with CSS Variables | Grid & Flexbox |
| **Fonts** | Google Fonts (Inter, JetBrains Mono) | Latest |

---

## 📦 Installation & Setup

### System Requirements
- Python 3.7 or higher
- pip (Python Package Manager)
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Minimum 512MB RAM for optimal performance

### Installation Steps

1. **Clone or Navigate to Project Directory**
   ```bash
   cd "s:\SEMESTER 4\Programming for AI(lab)\Task\Task 04 - Copy"
   ```

2. **Install Python Dependencies**
   ```bash
   pip install -r requirements.txt
   ```
   
   This installs:
   - Flask 2.3.3
   - Werkzeug 2.3.7

3. **Launch the Application**
   ```bash
   python app.py
   ```

4. **Access the Application**
   - Open your browser and navigate to: `http://localhost:5000`
   - The application will be immediately available

---

## 🚀 Usage Guide

### Basic Workflow
1. **Input Board Configuration**
   - Enter board size (N) in the input field
   - Or use quick preset buttons (4×4, 8×8, 10×10, 12×12)

2. **Specify Display Preferences**
   - Set number of solutions to visualize (1-100)
   - Recommended: 5-10 for larger boards

3. **Initiate Computation**
   - Click "SOLVE N-QUEENS" button
   - Monitor real-time computation progress

4. **Analyze Results**
   - View aggregate statistics (Board Size, Total Solutions, Execution Time)
   - Examine individual solution chessboards
   - Verify queen positions in array format

### Performance Guidelines
| Board Size | Solutions | Avg. Time | Status |
|-----------|-----------|-----------|--------|
| 4×4 | 2 | < 1ms | Instant |
| 8×8 | 92 | 50-100ms | Fast |
| 10×10 | 724 | 500ms-1s | Moderate |
| 12×12 | 14,200 | 5-10s | Slow |
| 14×14 | 365,596 | 30-60s | Very Slow |

---

## 🎨 Design & Color Palette

### Color System
| Element | Color Code | Purpose |
|---------|-----------|---------|
| **Primary** | #0F172A | Main background |
| **Secondary** | #6366F1 | Buttons & highlights |
| **Accent** | #F59E0B | Interactive elements |
| **Tertiary** | #06B6D4 | Complementary accents |
| **Success** | #10B981 | Positive feedback |
| **Danger** | #EF4444 | Error states |

### Typography
- **Headings**: Inter (700-800 weight)
- **Body Text**: Inter (400-500 weight)
- **Code/Data**: JetBrains Mono (400-500 weight)

---

## 📁 Project Structure

```
N-Queens-Solver/
│
├── app.py                      # Flask application entry point
│   ├── NQueensProblem class    # Algorithm implementation
│   ├── Route handlers          # /solve endpoint
│   └── Configuration           # App settings & CORS
│
├── requirements.txt            # Python dependencies
│
├── templates/
│   └── index.html             # Single-page application template
│       ├── Header section      # Branding & navigation
│       ├── Configuration panel # User inputs
│       ├── Results section     # Solution display
│       └── Footer              # Attribution & info
│
├── static/
│   ├── style.css              # Complete styling (1000+ lines)
│   │   ├── Design system      # CSS variables
│   │   ├── Components         # Reusable styles
│   │   ├── Animations         # Transitions & keyframes
│   │   └── Responsive         # Media queries
│   │
│   └── script.js              # Client-side logic
│       ├── Event handlers     # User interactions
│       ├── API communication  # Fetch calls
│       ├── DOM manipulation   # Results rendering
│       └── Utilities          # Helper functions
│
├── README.md                   # Documentation (this file)
└── .gitignore                 # Git configuration
```

---

## 🔧 Algorithm Details

### Backtracking Implementation
```
Algorithm: Solve(board, row)
  IF row == N:
    ADD board TO solutions
    RETURN
  
  FOR col IN [0, N):
    IF isSafe(board, row, col):
      board[row] = col
      Solve(board, row + 1)
      board[row] = -1
```

### Constraint Checking
- **Row Constraint**: No two queens in same row
- **Column Constraint**: No two queens in same column
- **Diagonal Constraints**: No two queens on same diagonal

### Optimization Techniques
- Early termination on constraint violation
- Minimal state management (1D array instead of 2D)
- Efficient bit-manipulation compatible (future enhancement)

---

## 🌐 API Specification

### Endpoint: POST `/solve`

**Request Body:**
```json
{
  "n": 8,
  "num_solutions": 5
}
```

**Response (Success):**
```json
{
  "success": true,
  "board_size": 8,
  "total_solutions": 92,
  "displayed_solutions": 5,
  "time_taken": "0.0842",
  "solutions": [
    {
      "index": 1,
      "positions": [0, 4, 7, 5, 2, 6, 1, 3],
      "board": [[...], [...], ...]
    }
  ]
}
```

**Error Response:**
```json
{
  "error": "Board size must be at least 1"
}
```

---

## 💻 Development

### Local Development Setup
```bash
# Create virtual environment (optional)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run in debug mode
python app.py  # Flask debug mode enabled by default
```

### Code Quality
- **Format**: PEP 8 compliant Python
- **Browser Support**: Modern browsers (ES6 JavaScript)
- **Accessibility**: WCAG 2.1 Level AA

---

## 🚢 Deployment

### Production Deployment

**Using Gunicorn (Recommended):**
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 app:app
```

**Environment Variables:**
```bash
FLASK_ENV=production
FLASK_DEBUG=0
```

### Docker Deployment (Optional)
```dockerfile
FROM python:3.9
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:8000", "app:app"]
```

---

## 📊 Performance Optimization

### Client-Side
- Lazy loading of solution cards
- CSS animations instead of JavaScript
- Event delegation for dynamic elements
- Efficient DOM manipulation

### Server-Side
- Optimized backtracking algorithm
- Early constraint checking
- Minimal data serialization
- Async request handling

---

## 🔐 Security Considerations

- Input validation on board size
- Type checking for API parameters
- CORS protection enabled
- No dangerous eval() or exec() calls
- HTML escaping for user data

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **Port 5000 in use** | Modify `app.py` to use different port (e.g., 5001) |
| **Module not found** | Run `pip install -r requirements.txt` |
| **Slow computation** | Reduce board size or number of displayed solutions |
| **Browser compatibility** | Use modern browser with ES6 support |

---

## 📚 Educational Value

This project demonstrates:
- **Algorithm Design**: Backtracking paradigm
- **Web Development**: Flask full-stack implementation
- **UI/UX**: Professional modern design patterns
- **Performance**: Optimization techniques
- **Problem Solving**: Classic CS problem

---

## 📄 License

This project is provided for educational purposes.

---

## 👤 About the Developer

**Shumaila Maryam**  
AI & Software Development Enthusiast  
Year 2026

---

## 📞 Support & Feedback

For issues or suggestions, please review the code documentation in the respective files:
- Backend logic: `app.py`
- Frontend styling: `static/style.css`
- User interactions: `static/script.js`

---

**Last Updated:** February 2026  
**Version:** 1.0.0
