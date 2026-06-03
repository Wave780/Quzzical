
import './App.css'
import QuizCard from './quiz-card'
import { useEffect, useState, useRef } from 'react'

export default function App() {

  // State variables to manage quiz functionality
  const [quizeStatrt, setQuizStart] = useState(false) // Track if quiz has started
  const [question, setQuestion] = useState([]) // Store fetched quiz questions
  const [answered, setAnswered] = useState(false) // Track if user has checked their answers
  const [selections, setSelections] = useState({}) // Store user selections for each question
  const [current, setCurrent] = useState(0) // Track current question index
  const [score, setScore] = useState(0) // Store final score
  const hasFetched = useRef(false); // Prevent multiple API calls



  // Fetch quiz questions from Open Trivia Database API
  useEffect(() => {

    if (hasFetched.current) return;
    hasFetched.current = true;

    fetch("https://opentdb.com/api.php?amount=5&category=9&difficulty=easy&type=multiple")
      .then(res => res.json())
      .then(data => setQuestion(data.results))
  },
    []);

  // Start the quiz when user clicks "Start quiz" button
  function startQuiz() {
    setQuizStart(true)
    console.log(quizeStatrt)
  }

  // Show loading message while questions are being fetched
  if (!question.length) return <p>Loading...</p>;

  const q = question[current];
  if (!q) return <p>Quiz Complete!</p>;



  // Calculate final score by comparing all selections with correct answers
  function handleCheckAnswer() {
    if (!selections[current]) return;
    setAnswered(true);
    if (answered) return;
    let finalScore = 0;
    question.forEach((q, index) => {
      if (selections[index] === q.correct_answer) {
        finalScore += 1;
      }
    });
    setScore(finalScore)
  }

  // Store user's option selection for a specific question
  function handleSelect(index, option) {
    setSelections(prev => ({ ...prev, [index]: option }))
  }


  // Reset quiz state and return to start screen
  function handleRefresh() {
    setQuizStart(false)
    setAnswered(false)
    setSelections({})
    setScore(0)
  }


  return (
    <div className="App">
      {quizeStatrt ? (

        <div>
          {/* Display all quiz questions */}
          {question.map((q, index) => {
            const options = [
              ...q.incorrect_answers,
              q.correct_answer
            ]; return (
              <QuizCard
                key={index}
                question={q.question}
                options={options}
                answer={q.correct_answer}
                selected={selections[index] || null}
                checked={answered}
                onSelect={(option) => handleSelect(index, option)}
              />
            )
          })}
          <div className='check-container'>
            {/* Show score after checking answers */}
            {answered && <p>You scored {score}/5 correct answers</p>}
            {/* Toggle between "Check Answer" and "Play Again" button */}
            {answered ? (<button onClick={handleRefresh}>Play Again</button>) :
              <button
                className='check-btn'
                onClick={handleCheckAnswer}
                disabled={!selections[current] || answered
                }>Check Answer</button>
            }


          </div>

        </div>

      )


        : <div className="start-page">
          <h1>Quizzi</h1>
          <p>Some description if needed </p>
          <button onClick={startQuiz}>Start quiz</button> </div>}
    </div>
  )
}







