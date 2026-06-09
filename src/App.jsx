import { useState } from "react";

function App() {
  const[currentQuestions, setCurrentQuestions] = useState(0);
  const[score, setScore] = useState(0);
  const[showScore, setShowScore] = useState(false);

  const questions = [
    {
      question: "what is the Capital of india",
      options: [
        "delhi",
        "Mumbai",
        "punjab",
        "gujrat"
      ],
      answer: "delhi"
    },
    {
      question: "2+2= ?",
      options: [
        "4",
        "5",
        "6",
        "7"
      ],
      answer: "4"
    },
     {
      question: "react is = ?",
      options: [
        "framework",
        "library",
        "javascript",
        "tool"
      ],
      answer: "framework"
    }
  ];

  function checkAnswer(selectOptions) {
    if(selectOptions === questions[currentQuestions].answer) {
      setScore(score + 1);
    }
     if(currentQuestions < questions.length -1) {
      setCurrentQuestions(currentQuestions + 1);
     }else {
      setShowScore(true);
     }
  }

  if(showScore) {
    return(
      <div>
        <h1>Quiz Completed</h1>
      <h1>Score: {score}</h1>
      </div>
    )
  }

  return (
    <div>
      {questions[currentQuestions].question}
      <br></br>
       <br></br>
      {questions[currentQuestions].options.map((option, index) =>(
        <button onClick={() =>  checkAnswer(option)}>{option} </button>
      ))}

    </div>
  )

};

export default App;