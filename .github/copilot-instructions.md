<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project: CVtoLetterFullstackAI

This is a full-stack AI application that converts CVs/resumes to professional cover letters.

### Technology Stack
- **Frontend**: React + TypeScript, built with Vite
- **Backend**: Node.js + Express + TypeScript
- **Build Tool**: Vite (client), tsc (server)
- **Package Manager**: npm with workspaces

### Project Structure
- `client/` - React frontend application
- `server/` - Express backend API
- Root contains workspace configuration

### Development Commands
- `npm run dev` - Run both client and server in development mode
- `npm run dev:client` - Run only the frontend (port 3000)
- `npm run dev:server` - Run only the backend (port 3001)
- `npm run build` - Build both client and server for production
- `npm start` - Start production server

### Important Notes
- Use `npm.cmd` instead of `npm` on Windows if execution policy issues occur
- The frontend proxies `/api` requests to the backend server
- AI integration placeholder exists in `/server/src/index.ts` - needs implementation
- Environment variables should be configured in `server/.env` (copy from `.env.example`)

### Next Steps for Development
1. Implement AI integration (OpenAI, Anthropic, or other AI service)
2. Add file upload support for CV documents (.pdf, .docx)
3. Enhance the UI with better styling and user feedback
4. Add authentication and user session management
5. Implement database for storing CVs and generated letters
6. Add more customization options for cover letter generation
