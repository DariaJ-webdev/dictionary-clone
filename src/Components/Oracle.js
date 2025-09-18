import '../styles/oracle.css';
import React, {useState} from 'react';




const responses = [
"Reply hazy, try again.🫨",
"Ask again later.⌚",
"Better not to tell you now.🫢",
"Cannot predict now.🤷🏾",
"Concentrate and ask again.😣",
"It is certain.🙂‍↕️",
"It is decidedly so.🙂‍↕️",
"Without a doubt.🙃",
"Yes, definitely.🙂‍↕️",
"You may rely on it.🆗",
"As I see it, yes.🆗",
"Hopefully.🕊️",
"Outlook good.😄",
"Yes.🙂‍↕️",
"Signs point to yes.🚦",
"Signs point to no.🚩",
"Don't count on it.🙂‍↔️",
"That would be a no.🙅🏾",
"Yeah, no.🙃",
"Doubtful.😔",
"Outlook not so good.😨",
"My sources say nope.🙂‍↔️",
];


function Oracle() {
  const [question, setQuestion] = useState("");
  const [prediction, setPrediction] = useState("");
  const [isShaking, setIsShaking] = useState(false);

  const handleShake = (e) => {
    e.preventDefault();
    const rand = Math.floor(Math.random() * responses.length);
    setPrediction(responses[rand]);
    setIsShaking(true);
  };

  const handleAnimationEnd = () => {
    setIsShaking(false);
  };

  const handleReset = () => {
    setQuestion("");
    setPrediction(" ");
    setIsShaking(false);
  };

  return (
    <div className="oracle__container">
      <div
        className={`oracle__sphere ${isShaking ? "is-wobbling" : ""}`}
        onAnimationEnd={handleAnimationEnd}
        aria-live="polite"
        role="status"
      >
        <h1 className="oracle__title">Oracle 8</h1>
        <p className="oracle__predict">{prediction}</p>
      </div>

      <form className="oracle__form" onSubmit={handleShake}>
        <input
          type="text"
          className="question"
          placeholder="Ask your yes/no question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          aria-label="Ask your yes/no question"
        />
        <button
          className="oracle__shake"
          type="submit"
          disabled={isShaking}
        >
          {isShaking ? "Shaking..." : "Shake Me"}
        </button>
        <button
          className="doOver"
          type="button"
          onClick={handleReset}
        >
          Do Over
        </button>
      </form>
    </div>
  );
}

export default Oracle;
