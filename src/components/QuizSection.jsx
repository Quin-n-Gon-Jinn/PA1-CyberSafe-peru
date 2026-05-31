import { useMemo, useState } from 'react';
import { quizQuestions } from '../data/securityContent.js';

export default function QuizSection() {
  const [answers, setAnswers] = useState({});

  const completedQuestions = Object.keys(answers).length;
  const score = useMemo(
    () => quizQuestions.reduce((total, question) => (
      answers[question.id] === question.correctOption ? total + 1 : total
    ), 0),
    [answers],
  );
  const isCompleted = completedQuestions === quizQuestions.length;

  const selectAnswer = (questionId, optionIndex) => {
    setAnswers((currentAnswers) => ({ ...currentAnswers, [questionId]: optionIndex }));
  };

  const resetQuiz = () => setAnswers({});

  return (
    <section className="section section--surface" id="quiz">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Aprendizaje activo</p>
          <h2>Quiz de ciberseguridad</h2>
          <p>
            Responde las preguntas y recibe retroalimentación inmediata. Esta sección demuestra el uso de
            estado, eventos y renderizado condicional en React.
          </p>
        </div>

        <div className="quiz-layout">
          <div className="quiz-score">
            <span>Resultado</span>
            <strong>{score}/{quizQuestions.length}</strong>
            <p>
              {isCompleted
                ? score >= 3
                  ? '¡Buen resultado! Tienes una base sólida de seguridad digital.'
                  : 'Puedes mejorar. Revisa los consejos y vuelve a intentar.'
                : `Responde ${quizQuestions.length - completedQuestions} pregunta(s) más.`}
            </p>
            <button className="button button--primary button--full" type="button" onClick={resetQuiz}>
              Reiniciar quiz
            </button>
          </div>

          <div className="question-list">
            {quizQuestions.map((question, questionIndex) => {
              const selectedAnswer = answers[question.id];
              const hasAnswer = selectedAnswer !== undefined;

              return (
                <article className="question-card" key={question.id}>
                  <span className="question-card__number">Pregunta {questionIndex + 1}</span>
                  <h3>{question.question}</h3>
                  <div className="answer-grid">
                    {question.options.map((option, optionIndex) => {
                      const isSelected = selectedAnswer === optionIndex;
                      const isCorrect = question.correctOption === optionIndex;
                      let className = 'answer-button';

                      if (hasAnswer && isCorrect) className += ' answer-button--correct';
                      if (hasAnswer && isSelected && !isCorrect) className += ' answer-button--wrong';
                      if (isSelected) className += ' answer-button--selected';

                      return (
                        <button
                          className={className}
                          type="button"
                          key={option}
                          onClick={() => selectAnswer(question.id, optionIndex)}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {hasAnswer && (
                    <p className="feedback" role="status">
                      {selectedAnswer === question.correctOption ? 'Correcto. ' : 'Revisa esta idea. '}
                      {question.explanation}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
