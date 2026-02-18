import { useState } from 'react';
import './App.css';

function App() {
  const [cvText, setCvText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!cvText.trim()) {
      alert('Please enter your CV text');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/generate-letter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ cvText, jobDescription }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate cover letter');
      }

      const data = await response.json();
      setCoverLetter(data.coverLetter);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to generate cover letter. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>CV to Cover Letter AI</h1>
        <p>Transform your CV into a compelling cover letter</p>
      </header>

      <main className="main">
        <div className="input-section">
          <div className="input-group">
            <label htmlFor="cv-text">Your CV/Resume</label>
            <textarea
              id="cv-text"
              value={cvText}
              onChange={(e) => setCvText(e.target.value)}
              placeholder="Paste your CV or resume here..."
              rows={10}
            />
          </div>

          <div className="input-group">
            <label htmlFor="job-description">
              Job Description (Optional)
            </label>
            <textarea
              id="job-description"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here for a tailored cover letter..."
              rows={6}
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !cvText.trim()}
            className="generate-btn"
          >
            {loading ? 'Generating...' : 'Generate Cover Letter'}
          </button>
        </div>

        {coverLetter && (
          <div className="output-section">
            <h2>Your Cover Letter</h2>
            <div className="cover-letter">
              <pre>{coverLetter}</pre>
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(coverLetter)}
              className="copy-btn"
            >
              Copy to Clipboard
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
