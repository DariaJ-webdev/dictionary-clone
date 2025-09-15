import '../styles/scramble.css';
import React, { useState } from 'react';

const WordScramble = () => {
  const [inputValue, setInputValue] = useState('');
  const [isPlayOn, setIsPlayOn] = useState(false);
  const [message, setMessage] = useState(null);
  const [correctWord, setCorrectWord] = useState('');
  const [scrambledWord, setScrambledWord] = useState('');
  const [lastWord, setLastWord] = useState('');
  const [guessCount, setGuessCount] = useState(0);

  const MAX_GUESSES = 3;

  const handleInputChange = (event) => {
    const val = event.target.value;
    setInputValue(val);

    // Clear message when user starts typing again
    if (message) setMessage(null);
  };

  const scrambleWord = (word) => {
    if (word.length < 4) return word;

    let scrambled = word;
    let attempts = 0;

    while (scrambled === word && attempts < 10) {
      const chars = word.split('');
      for (let i = chars.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [chars[i], chars[j]] = [chars[j], chars[i]];
      }
      scrambled = chars.join('');
      attempts++;
    }

    return scrambled;
  };

  const isValidLength = (word) => {
    const cleaned = word.replace(/\s/g, '');
    return cleaned.length >= 8 && cleaned.length <= 12;
  };

  const fetchNewWord = async () => {
    try {
      const response = await fetch(
        'http://api.wordnik.com/v4/words.json/randomWord?api_key=a05umrt6dbywtibczwir5xqacdsukukuopijemat7c22sb2vx'
      );

      const result = await response.json();
      const fetchedWord = result.word;

      if (!isValidLength(fetchedWord) || fetchedWord === lastWord) {
        return fetchNewWord();
      }

      setLastWord(fetchedWord);
      setCorrectWord(fetchedWord);
      setScrambledWord(scrambleWord(fetchedWord));
      setGuessCount(0);
      setMessage(null);
      setInputValue('');
    } catch (error) {
      console.error('Failed to fetch word:', error);
      setMessage('Failed to load a new word. Try again!');
    }
  };

  const handleStartGame = () => {
    fetchNewWord();
    setIsPlayOn(true);
    setInputValue('');
    setMessage(null);
    setGuessCount(0);
  };

  const handleStartGameNew = () => {
    fetchNewWord();
    setIsPlayOn(false);
    setInputValue('');
    setMessage(null);
    setGuessCount(0);
  };

  const handleButtonClick = () => {
    const guess = inputValue.trim();

    if (!guess) {
      setMessage('Please enter a word.');
      return;
    }

    if (guessCount >= MAX_GUESSES) {
      return;
    }

    if (guess.toLowerCase() === correctWord.toLowerCase()) {
      setMessage('You got it, genius!');
      setIsPlayOn(false);
      return;
    }

    const nextCount = guessCount + 1;
    setGuessCount(nextCount);

    if (nextCount >= MAX_GUESSES) {
      setMessage(`Out of tries! The word was: ${correctWord}`);
      setIsPlayOn(false);
    } else {
      const remaining = MAX_GUESSES - nextCount;
      setMessage(`Try again • ${remaining} ${remaining === 1 ? 'try' : 'tries'} left`);
    }
  };

  return (
    <div className="word__scramble">
      <h1>Word Scramble</h1>
      {message && (
        <div className="message">
          <p>{message}</p>
        </div>
      )}
      <div className="content">
        {isPlayOn ? (
          <>
            <div className="board">
              {(correctWord || '').split('').map((char, i) =>
                char === ' ' ? (
                  <span key={`space_${i}`} className="word-space"></span>
                ) : (
                  <span key={`${char}_${i}`} className="square__bg">
                    {inputValue[i] || ''}
                  </span>
                )
              )}
            </div>
            <p className="word-hint">
              {correctWord.trim().split(/\s+/).length} word{correctWord.trim().split(/\s+/).length > 1 ? 's' : ''}
            </p>
            <p className="scrambled__word">{scrambledWord}</p>
            <p className="attempts-hint">Attempts: {guessCount}/{MAX_GUESSES}</p>
            <div className="field">
              <input
                type="text"
                id="user-text"
                onChange={handleInputChange}
                value={inputValue}
              />
              <button
                className="button enter"
                type="button"
                onClick={handleButtonClick}
                disabled={guessCount >= MAX_GUESSES}
              >
                Enter
              </button>
            </div>
          </>
        ) : (
          <button
            className="start__game"
            type="button"
            onClick={handleStartGame}
          >
            Start Game
          </button>
        )}
        {isPlayOn && (
          <button
            className="start__game new"
            type="button"
            onClick={handleStartGameNew}
          >
            New Game
          </button>
        )}
      </div>
    </div>
  );
};

export default WordScramble;
