import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <main className="anniversary-banner" aria-labelledby="banner-title">
        <div className="banner-content">
          <div className="anniversary-mark" aria-hidden="true">
            <span className="anniversary-number">10</span>
            <span className="anniversary-label">YEARS</span>
          </div>

          <div className="banner-copy">
            <p className="banner-eyebrow">10TH ANNIVERSARY</p>
            <p className="banner-intro">おかげさまで、10周年。</p>
            <h1 id="banner-title">
              10周年ブランドムービー
              <br />
              公開
            </h1>
            <p className="banner-description">
              これまでの感謝と、これからの未来を込めた
              <br className="desktop-break" />
              ブランドムービーを公開しました。
            </p>
          </div>
        </div>
        <p className="banner-footer" aria-hidden="true">
          A DECADE OF STORIES <span>•</span> AND THE JOURNEY AHEAD
        </p>
      </main>
    </div>
  );
}

export default App;
