import React, { useEffect, useState } from 'react';
import '../styles/meaning.css'

const Meaning = ({ word }) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!word) return;

    const fetchMeaning = async () => {
        setLoading(true); 
      try {
        const response = await fetch(
          `https://www.dictionaryapi.com/api/v3/references/collegiate/json/${word}?key=9194b7cc-f1b4-4045-a531-776ee93a5a23`
        );
        const result = await response.json();

        if (Array.isArray(result) && result.length > 0 && typeof result[0] === 'object' && result[0].shortdef) {
        setData(result);
        setError(null);
        } else {
        setError('No definitions found.');
        setData(null);
        }

        } catch (err) {
        setError('Error fetching data.');
        setData(null);
      }
        setLoading(false); 

    };

    fetchMeaning();
  }, [word]);

  const posEmojiMap = {
  noun: '📘',
  verb: '🏃',
  adjective: '🎨',
  adverb: '🚀',
  pronoun: '🤵🏾',
  conjunction: '🔗',
  preposition: '📍',
  interjection: '💥',
  article: '📰',
};


  return (
    <React.Fragment>
      {loading && <p className="loading">Loading definition...</p>}
      <div className="meaning-container">
        {error && <p className="error">{error}</p>}
        {data &&
          data.map((entry, index) => (
            <div key={entry.meta.id} className="entry">
              <h2>{entry.meta.id}</h2>
              <p><strong>Part of Speech:</strong>{' '} {posEmojiMap[entry.fl.toLowerCase()] || '📚'} {entry.fl}</p>
              <ul>
                {entry.shortdef.map((def, i) => (
                  <li key={i}>{def}</li>
                ))}
              </ul>
              {entry.hwi.prs && entry.hwi.prs[0].sound && (
                <audio controls>
                  <source
                    src={`https://media.merriam-webster.com/audio/prons/en/us/mp3/${entry.hwi.prs[0].sound.audio.charAt(0)}/${entry.hwi.prs[0].sound.audio}.mp3`}
                    type="audio/mpeg"
                  />
                  Sorry, your browser does not support the audio element.
                </audio>
              )}
            </div>
          ))}
      </div>
    </React.Fragment>
  );
};

export default Meaning;
