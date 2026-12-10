import { useState, useCallback } from 'react'
import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";
// import type {ExcalidrawImperativeAPI} from '@excalidraw/excalidraw/types'
import './App.css'
import Canvas from './components/canvas';
import ChatPanel from './components/chat/ChatPanel';


function App() {
  const [ExcalidrawAPI, setExcalidrawAPI] = useState<ExcalidrawImperativeAPI | null>(null)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  const handleApiReady = useCallback((api: ExcalidrawImperativeAPI) => {
    setExcalidrawAPI(api)
  }, [])

  return (
    <div className={`app ${theme}`}>
      <div className="canvas-container">
        <Canvas onApiReady={handleApiReady} onThemeChange={setTheme} />
      </div>
      <ChatPanel />
    </div>
  )
}

export default App
