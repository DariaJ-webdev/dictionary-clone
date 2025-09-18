import './App.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBook, faBookOpen, faTimes} from '@fortawesome/free-solid-svg-icons';
import Meaning from './Components/Meaning';
import Related from  './Components/Related';
import React, {useState} from 'react';
import WordScramble from './Components/Word-scramble';
import Oracle from './Components/Oracle';
import logo from './personalBrandLogo.png';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [submittedWord, setSubmittedWord] = useState('');
  const [view, setView] = useState('definition'); 

  const handleViewChange = (newView) => {
    setSubmittedWord(searchTerm.trim());
    setView(newView);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setSubmittedWord(''); // This will clear the results display
    setView('definition'); // Reset the view to the default
  };

  return (
 <div className="App">
      <header className="reference__container">
        <div className="row">
          <div className="logo"><img src={logo} alt="webcraftx logo"/></div>
            <div className="reference__dict">
            <h1 className="dictionary"><FontAwesomeIcon icon={faBook} />Dictionary App</h1>
          </div>
          <div className="reference__thesa">
            <h1 className="thesaurus"><FontAwesomeIcon icon={faBookOpen} />Thesaurus App</h1>
          </div>
          <div className="developer">
            <a href="https://dariaj-webdev.github.io/Jones_D_eportfolio" className="myInfo" target="_blank">About the Developer</a>
          </div>
        </div>
        <div className="reference__search-container">
          <div className="search-box">
            <input 
              type="text"
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search a word or phrase..."
            />
           
            {searchTerm && (
              <button className="clear-btn" onClick={handleClearSearch}>
                <FontAwesomeIcon icon={faTimes} />
              </button>
            )}
            <button className="btn define" onClick={() => handleViewChange('definition')}>
              <span className="btn-text">Show Meaning</span>
            </button>
            <button className="btn relate" onClick={() => handleViewChange('related')}>
              <span className="btn-text">Show Related</span>
            </button> 
          </div>
        </div>
      </header>
      
      {submittedWord && view === 'definition' && (
        <Meaning word={submittedWord} />
      )}

      {submittedWord && view === 'related' && (
        <Related word={submittedWord} />
      )}
      <div className="games-container">
        <div className="game-box"><WordScramble /></div>
        <div className="game-box"><Oracle /></div>
        {/* You can add another game component here */}
      </div>
    </div>
 
  );
}

export default App;