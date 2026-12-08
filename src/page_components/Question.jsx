import "../style/style.css";

function Question({ question, answer}) {
    return (
        <div className="question-unit">
            <h3 className="question">{question}:</h3>
            <div className="answer">
                {answer}
            </div>
        </div>
    );
}

export default Question;