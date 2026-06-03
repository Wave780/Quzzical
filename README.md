# Quizzical - Interactive Quiz Application

A modern, interactive quiz application built with React and Vite. Test your knowledge with multiple-choice questions fetched from the Open Trivia Database.

## Features

✨ **Key Features:**
- 📝 5 randomly generated quiz questions from Open Trivia Database
- 🎯 Multiple choice options for each question
- ✅ Real-time answer checking with visual feedback
  - **Green button** = Correct answer
  - **Red button** = Your incorrect selection
- 📊 Score tracking and calculation
- 🔄 Play Again functionality to restart the quiz
- 💻 Responsive and user-friendly interface
- ⚡ Fast performance with Vite build tool

## Technologies Used

- **React** - UI library for building interactive components
- **Vite** - Lightning-fast build tool and dev server
- **CSS** - Custom styling for a polished look
- **Open Trivia Database API** - Provides quiz questions

## Project Structure

```
src/
├── App.jsx           # Main app component with quiz logic
├── App.css           # App styling
├── quiz-card.jsx     # Quiz card component for displaying questions
├── quiz-card.css     # Quiz card styling
├── main.jsx          # Entry point
├── index.css         # Global styles
└── assets/           # Static assets
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd Quzzical
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## How to Use

1. **Start the Quiz:** Click the "Start quiz" button on the home screen
2. **Select Answers:** Click on your preferred answer option for each question
3. **Check Answers:** Click the "Check Answer" button to validate all your selections
4. **View Score:** After checking, your final score will be displayed (X/5)
5. **Play Again:** Click "Play Again" to restart with new questions

## Quiz Features

### Answer Selection
- Click any option button to select your answer
- Selected options are highlighted in blue

### Answer Validation
- Click "Check Answer" to submit all answers
- Correct answers are highlighted in **green**
- Your incorrect selections are highlighted in **red**
- The correct answer is always shown in green

### Scoring
- You earn 1 point for each correct answer
- Final score is displayed as "X/5" after checking
- All 5 questions must have selections before checking

## Running the Project

### Development Mode
```bash
npm run dev
```
Starts the Vite dev server with hot module replacement (HMR)

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `dist` folder

### Preview Production Build
```bash
npm run preview
```
Locally preview the production build

## API Information

The app fetches quiz questions from the **Open Trivia Database API**:
- **Endpoint:** `https://opentdb.com/api.php?amount=5&category=9&difficulty=easy&type=multiple`
- **Category:** General Knowledge (ID: 9)
- **Difficulty:** Easy
- **Type:** Multiple Choice
- **Number of Questions:** 5

## Component Overview

### App.jsx
Main application component that handles:
- Quiz state management
- API data fetching
- Answer selection and validation
- Score calculation
- Quiz reset functionality

### quiz-card.jsx
Reusable component that displays:
- Quiz question text
- Multiple choice options
- Visual feedback for answers (selected/correct/incorrect)

## Future Enhancements

Potential features to add:
- 🎨 Difficulty level selector
- 📈 Quiz history and statistics
- 🏆 Leaderboard
- 🌙 Dark mode
- 📱 Mobile-optimized design
- ⏱️ Timer for each question
- 🔊 Sound effects

## Contributing

Contributions are welcome! Feel free to fork, make changes, and submit pull requests.

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or suggestions, please open an issue in the repository.

---

**Enjoy the quiz! 🎉**
