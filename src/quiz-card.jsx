import './quiz-card.css'

// QuizCard component displays a single quiz question with multiple choice options
export default function QuizCard({ question, options, answer, selected, checked, onSelect }) {

    // Determine button styling based on state: selected, correct, or incorrect
    const getButtonClass = (option) => {
        if (!checked) {
            // Before checking: show 'selected' class if option is selected
            return selected === option ? 'selected' : ''
        }
        // After checking: show 'correct' for right answer or 'incorrect' for wrong selection
        if (option === answer) return 'correct'
        if (selected === option && option !== answer) return 'incorrect'
        return ''
    }

    return (
        <div className="quiz-container">
            {/* Display the question */}
            <div className='question'>
                <h2>{question}</h2>
            </div>

            {/* Display answer options as buttons */}
            <div className="options">
                {options.map((option, index) => (
                    <button
                        key={index}
                        className={getButtonClass(option)}
                        onClick={() => onSelect(option)}
                        disabled={checked} // Disable all buttons after answers are checked
                    >

                        {option}
                    </button>
                ))}
            </div>
        </div>
    )
}