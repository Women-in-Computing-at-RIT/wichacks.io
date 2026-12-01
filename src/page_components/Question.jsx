import "../style/style.css";

function Question({ question, answer}) {
    return (
        <div className="question-unit">
            <h3 className="question">{question}:</h3>
            <p className="answer">
                {answer}
            </p>
        </div>
    );
}

export default Question;