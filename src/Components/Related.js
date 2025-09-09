import React, { useEffect, useState } from 'react';
import '../styles/meaning.css';

const Related = ({ word }) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!word) return;

    const fetchRelated = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://www.dictionaryapi.com/api/v3/references/thesaurus/json/${word}?key=1dc62026-c37b-4fde-9aae-dcae98b04dd0`
        );
        const result = await response.json();

        if (Array.isArray(result) && result.length > 0 && typeof result[0] === 'object' && (result[0].meta.syns || result[0].meta.ants)) {
          setData(result);
          setError(null);
        } else {
          setError('No related words found.');
          setData(null);
        }
      } catch (err) {
        setError('Error fetching data.');
        setData(null);
      }
      setLoading(false);
    };

    fetchRelated();
  }, [word]);

  return (
    <React.Fragment>
      {loading && <p className="loading">Loading related words...</p>}
      <div className="related-container">
        {error && <p className="error">{error}</p>}
        {data &&
          data.map((entry, index) => (
            <div key={entry.meta.id} className="entry">
              <h2>{entry.meta.id}</h2>
              <p><strong>Part of Speech:</strong> {entry.fl}</p>

              {/* Display Synonyms */}
              {entry.meta.syns && entry.meta.syns.length > 0 && (
                <div>
                  <h3>Synonyms:</h3>
                  <ul>
                    {entry.meta.syns.map((syn, i) => (
                      <li key={i}>{syn.join(', ')}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Display Antonyms */}
              {entry.meta.ants && entry.meta.ants.length > 0 && (
                <div>
                  <h3>Antonyms:</h3>
                  <ul>
                    {entry.meta.ants.map((ant, i) => (
                      <li key={i}>{ant.join(', ')}</li>
                    ))}
                  </ul>
                </div>
              )}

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

export default Related;