import { useState } from 'react'
import './assets/app.scss'
import Nav from './components/Nav'
import Dock from './components/Dock'
import Github from './components/windows/Github'
import Note from './components/windows/Note'
import Resume from './components/windows/Resume'
import Spotify from './components/windows/Spotify'
import Console from './components/windows/Console'


function App() {
  
  const [windowState, setwindowState] = useState({
    Github: false,
    Note: false,
    Resume:false,
    Spotify:false,
    Console:false
  })

  return (
    <>
      <main>
        <Nav />
   
        <Dock windowState= {windowState} setwindowState ={setwindowState}/>  
       {windowState.Github && <Github windowName="Github" setWindowsState={setwindowState} />}
       {windowState.Note && <Note windowName='Note' setWindowsState={setwindowState}/>}
       { windowState.Resume &&<Resume windowName ='Resume' setWindowsState={setwindowState}/>}
        {windowState.Spotify &&<Spotify windowName ='Spotify' setWindowsState={setwindowState}/>}
       {windowState.Console && <Console windowName ='Console' setWindowsState={setwindowState}/>}
      </main>
    </>
  )
}

export default App
