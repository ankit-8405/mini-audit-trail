import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// In-memory storage
let versions = [];
let currentContent = '';

// Custom diff logic
function calculateDiff(oldText, newText) {
  const oldWords = oldText.trim() ? oldText.split(/\s+/) : [];
  const newWords = newText.trim() ? newText.split(/\s+/) : [];
  
  const oldSet = new Set(oldWords);
  const newSet = new Set(newWords);
  
  const added = newWords.filter(word => !oldSet.has(word));
  const removed = oldWords.filter(word => !newSet.has(word));
  
  const addedCount = added.length;
  const removedCount = removed.length;
  const totalChanges = addedCount + removedCount;
  
  return {
    added,
    removed,
    addedCount,
    removedCount,
    totalChanges,
    summary: `${addedCount} words added, ${removedCount} words removed`
  };
}

app.post('/save-version', (req, res) => {
  const { content } = req.body;
  
  const diff = calculateDiff(currentContent, content);
  
  const version = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    content,
    diff,
    previousContent: currentContent
  };
  
  versions.push(version);
  currentContent = content;
  
  res.json({ success: true, version });
});

app.get('/versions', (req, res) => {
  res.json(versions);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
