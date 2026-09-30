
function Question({ question, answer, onClickEvent}) {
    return (
        <div className="question-unit">
            <button type="button" className="question" onClick={onClickEvent}>
            <h3>{question} :</h3>
            </button>
            <p className="answer">
                {answer}
            </p>
        </div>
    );
}

export default Question;