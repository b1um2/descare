const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, 'fontend')));

app.get('/chat', (req, res) => {
  res.sendFile(path.join(__dirname, 'fontend', 'chat', 'chat.html'));
});

app.get('/chats', (req, res) => {
  res.sendFile(path.join(__dirname, 'fontend', 'chats', 'chats.html'));
});

app.get('/friends', (req, res) => {
  res.sendFile(path.join(__dirname, 'fontend', 'friends', 'friends.html'));
});

app.get('/', (req, res) => {
  res.redirect('/chats'); 
});

app.post('/api/send-message', (req, res) => {
  console.log(req)
})

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});