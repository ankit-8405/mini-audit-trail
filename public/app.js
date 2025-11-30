const { useState, useEffect } = React;

const API_URL = window.location.origin;

function App() {
  const [content, setContent] = useState('');
  const [versions, setVersions] = useState([]);

  useEffect(() => {
    fetchVersions();
  }, []);

  const fetchVersions = async () => {
    try {
      const res = await fetch(`${API_URL}/versions`);
      const data = await res.json();
      setVersions(data);
    } catch (err) {
      console.error('Error fetching versions:', err);
    }
  };

  const saveVersion = async () => {
    try {
      const res = await fetch(`${API_URL}/save-version`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content })
      });
      const data = await res.json();
      if (data.success) {
        await fetchVersions();
      }
    } catch (err) {
      console.error('Error saving version:', err);
    }
  };

  return React.createElement('div', { className: 'container' },
    React.createElement('div', { className: 'panel' },
      React.createElement('h1', null, 'Mini Audit Trail Generator'),
      React.createElement('h2', null, 'Content Editor'),
      React.createElement('textarea', {
        value: content,
        onChange: (e) => setContent(e.target.value),
        placeholder: 'Start typing your content here...'
      }),
      React.createElement('button', { onClick: saveVersion }, 'Save Version')
    ),
    React.createElement('div', { className: 'panel' },
      React.createElement('h2', null, 'Version History'),
      React.createElement('div', { className: 'version-list' },
        versions.length === 0
          ? React.createElement('div', { className: 'empty-state' }, 'No versions saved yet')
          : versions.map(v => 
              React.createElement('div', { key: v.id, className: 'version-item' },
                React.createElement('div', { className: 'version-header' },
                  React.createElement('span', null, `Version #${v.id}`),
                  React.createElement('span', null, new Date(v.timestamp).toLocaleString())
                ),
                React.createElement('div', { className: 'version-summary' }, v.diff.summary),
                React.createElement('div', { className: 'diff-details' },
                  v.diff.addedCount > 0 && React.createElement('div', null,
                    React.createElement('strong', null, 'Added: '),
                    v.diff.added.map((word, i) => 
                      React.createElement('span', { key: i, className: 'added' }, word)
                    )
                  ),
                  v.diff.removedCount > 0 && React.createElement('div', null,
                    React.createElement('strong', null, 'Removed: '),
                    v.diff.removed.map((word, i) => 
                      React.createElement('span', { key: i, className: 'removed' }, word)
                    )
                  )
                )
              )
            ).reverse()
      )
    )
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
