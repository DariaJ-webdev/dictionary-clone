import '../styles/scramble.css';
import React, { useState, useEffect } from 'react';

const WordScramble = () => {
    const [inputValue, setInputValue] = useState('');
    const [isPlayOn, setIsPlayOn] = useState(false);
    const [message, setMessage] = useState(null);
    const [correctWord, setCorrectWord] = useState("");
    const [scrambledWord, setScrambledWord] = useState("");

    const handleInputChange = (event) => {
        setInputValue(event.target.value);
    };
const scrambleWord = (word) => {
    let scrambled = word;
    let attempts = 0;

    while (scrambled === word && attempts < 5) {
        const wordsArray = word.split(' ');
        const scrambledWordsArray = wordsArray.map(singleWord => {
            const chars = singleWord.split('');
            for (let i = chars.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [chars[i], chars[j]] = [chars[j], chars[i]];
            }
            return chars.join('');
        });
        scrambled = scrambledWordsArray.join(' ');
        attempts++;
    }

    return scrambled;
};

const [lastWord,setLastWord] = useState("");

    const fetchNewWord = async () => { 
    try {
        let fetchedWord = "";
        let attempts = 0;
    
        do { 
            const response = await fetch("https://random-word-api.herokuapp.com/word"); 
            const result = await response.json(); 
            fetchedWord = result[0]; 
            attempts++;
        } while (fetchedWord === lastWord && attempts < 5);

        setLastWord(fetchedWord);
        setCorrectWord(fetchedWord); 
        setScrambledWord(scrambleWord(fetchedWord)); 
    } catch (error) { 
        console.error("Failed to fetch word:", error); 
        setMessage("Failed to load a new word. Try again!"); 
    } 
};


    const handleStartGame = () => {
        fetchNewWord(); 
        setIsPlayOn(true);
        setInputValue('');
        setMessage(null);
    };

    const handleStartGameNew = () => {
        fetchNewWord(); 
        setIsPlayOn(false);
        setInputValue("");
        setMessage(null);
    };

    const handleButtonClick = () => {
        if (inputValue.toLowerCase() === correctWord.toLowerCase()) {
            setMessage("You got it, genius!");
            setIsPlayOn(false);
        } else if (inputValue.trim() !== "") {
            setMessage("Try Again");
        } else {
            setMessage("Please enter a word.");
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
                            {(correctWord || "").split('').map((char, i) => (
                            
                                char === ' ' ? (
                                    <span key={`space_${i}`} className="word-space"></span>
                                ) : (
                                    <span 
                                        key={`${char}_${i}`}
                                        className="square__bg">
                                        {inputValue[i] || ''}
                                    </span>
                                )
                            ))}
                        </div>
                        <p className="scrambled__word">{scrambledWord}</p>
                        <div className="field">
                            <input 
                                type="text" 
                                id="user-text" 
                                onChange={handleInputChange} 
                                value={inputValue}
                            />
                            <button className="button enter" type="button" onClick={handleButtonClick}>Enter</button>
                        </div>
                    </>
                ) : (
                    <button 
                        className="start__game" 
                        type="button" 
                        onClick={handleStartGame}>Start Game
                    </button>
                )}
                {isPlayOn && (
                    <button 
                        className="start__game new" 
                        type="button"
                        onClick={handleStartGameNew}>New Game
                    </button>
                )}
            </div>
        </div>
    );
}

export default WordScramble;