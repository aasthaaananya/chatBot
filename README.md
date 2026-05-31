# Chatbot Project

A simple React chatbot built with Vite. This project includes a chat interface, user and bot message rendering, and a lightweight chatbot response engine powered by the `supersimpledev` package.

## Features

- Chat input with send button
- User and chatbot message display
- Avatar support for user and bot messages
- Message history rendered in a conversational chat window
- Built with React 19 and Vite for fast development feedback

## Tech Stack

- React 19
- Vite
- ESLint
- `supersimpledev` for chatbot responses

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Then open the local URL shown in the terminal, usually `http://localhost:5173`.

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Project Structure

- `src/App.jsx` — main application container
- `src/components/ChatInput.jsx` — message input and send button
- `src/components/ChatMessages.jsx` — renders the conversation list
- `src/components/ChatMessage.jsx` — individual chat message UI
- `src/assets/` — avatar and static assets

## How it Works

1. User types a message in the chat input.
2. Clicking `Send` adds the user message to state.
3. The app calls `Chatbot.getResponse(inputText)` from `supersimpledev`.
4. The chatbot response is added to the chat history.

## Customize

- Update the input placeholder in `src/components/ChatInput.jsx`
- Change the user/bot avatars in `src/assets/`
- Adjust styling in `src/App.css` and `src/index.css`

## Notes

- The chatbot behavior is based on the installed `supersimpledev` package.
- If `Chatbot.getResponse` is unavailable, the app falls back to a placeholder response.

## License

This project is currently unlicensed. Add a `LICENSE` file if you want to make the terms official.
