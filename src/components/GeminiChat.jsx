
import React, { useState } from 'react';

import {
  Box,
  Paper,
  Typography,
  TextField,
  IconButton,
  Button,
  Fab,
  CircularProgress
} from '@mui/material';

import SmartToyIcon from '@mui/icons-material/SmartToy';
import SendIcon from '@mui/icons-material/Send';
import CloseIcon from '@mui/icons-material/Close';



function GeminiChat() {

  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {

    if (!question.trim() || loading) return;

    const userQuestion = question.trim();

    setMessages(prev => [
      ...prev,
      { role: 'user', text: userQuestion }
    ]);

    setQuestion('');
    setLoading(true);

    try {

      const response = await fetch(
        'https://viji-django-latest.onrender.com/Inventory/chatbot/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            question: userQuestion
          })
        }
      );

      const contentType = response.headers.get('content-type');

      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Django returned HTML. Check chatbot URL.');
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.details?.message || 'Gemini API error'
        );
      }

      setMessages(prev => [
        ...prev,
        { role: 'ai', text: data.answer }
      ]);

    } catch (error) {

      setMessages(prev => [
        ...prev,
        { role: 'ai', text: error.message }
      ]);

    } finally {

      setLoading(false);

    }
  };

  return (
    <>
      {/* Floating Gemini Button */}

      {!open && (
        <Fab
          onClick={() => setOpen(true)}
          sx={{
            position: 'fixed',
            bottom: 25,
            right: 25,
            background: '#19bdb5',
            color: 'white',
            zIndex: 1300,
            '&:hover': {
              background: '#129d96'
            }
          }}
        >
          <SmartToyIcon fontSize="large" />
        </Fab>
      )}

      {/* Gemini Sidebar */}

      {open && (
        <Paper
          elevation={10}
          sx={{
            position: 'fixed',
            right: 0,
            top: 0,
            width: { xs: '100%', sm: 380 },
            height: '100vh',
            zIndex: 1400,
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 0
          }}
        >

          {/* Header */}

          <Box
            sx={{
              background: '#19bdb5',
              color: 'white',
              p: 2,
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}
          >

            <SmartToyIcon fontSize="large" />

            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h6" fontWeight="bold">
                Gemini AI
              </Typography>

              <Typography variant="caption">
                AI Assistant
              </Typography>
            </Box>

         <IconButton
  color="inherit"
  onClick={() => setMessages([])}
  title="Clear chat"
>
  🗑️
</IconButton>
            <IconButton
              color="inherit"
              onClick={() => setOpen(false)}
            >
              <CloseIcon />
            </IconButton>

          </Box>

          {/* Chat Messages */}

          <Box
            sx={{
              flexGrow: 1,
              overflowY: 'auto',
              p: 2,
              background: '#f5f7fa'
            }}
          >

            {messages.length === 0 && (
              <Box sx={{ textAlign: 'center', mt: 15 }}>
                <SmartToyIcon
                  sx={{ fontSize: 55, color: '#19bdb5' }}
                />

                <Typography variant="h6">
                  Hello! 👋
                </Typography>

                <Typography color="text.secondary">
                  How can I help you today?
                </Typography>
              </Box>
            )}

            {messages.map((msg, index) => (

              <Box
                key={index}
                sx={{
                  display: 'flex',
                  justifyContent:
                    msg.role === 'user'
                      ? 'flex-end'
                      : 'flex-start',
                  mb: 2
                }}
              >

                <Paper
                  sx={{
                    p: 1.5,
                    maxWidth: '85%',
                    background:
                      msg.role === 'user'
                        ? '#d1f5f2'
                        : 'white',
                    borderRadius: 2
                  }}
                >

                  <Typography
                    fontWeight="bold"
                    fontSize={13}
                  >
                    {msg.role === 'user' ? 'You' : 'Gemini AI'}
                  </Typography>

                  <Typography
                    sx={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}
                  >
                    {msg.text}
                  </Typography>

                </Paper>

              </Box>

            ))}

            {loading && (
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <CircularProgress size={18} />
                <Typography variant="body2">
                  Gemini is thinking...
                </Typography>
              </Box>
            )}

          </Box>

          {/* Input Area */}

          <Box
            sx={{
              p: 2,
              display: 'flex',
              gap: 1,
              borderTop: '1px solid #ddd'
            }}
          >

            <TextField
              fullWidth
              size="small"
              placeholder="Ask anything..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={loading}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
            />

            <Button
              variant="contained"
              onClick={sendMessage}
              disabled={loading || !question.trim()}
              sx={{
                background: '#19bdb5',
                minWidth: 45
              }}
            >
              <SendIcon />
            </Button>

          </Box>

        </Paper>
      )}
    </>
  );
}

export default GeminiChat;
