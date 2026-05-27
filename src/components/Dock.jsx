import React from "react";
import './dock.scss'
import Note from "./windows/Note";
import Resume from "./windows/Resume";
import Console from "./windows/Console";
import Spotify from "./windows/Spotify";
 

const Dock=({windowState,setwindowState})=> {
  return (
     <footer className="dock">
         <div onClick={()=>{setwindowState(state=>({...state,Github:true}))} }
         className="icon github"><img src="/dock_icon/github.svg" alt="" /></div>
         <div onClick={()=> {setwindowState(state=>({...state,Note:true}))}}
          className="icon note"><img src="/dock_icon/note.svg" alt="" /></div>
         <div onClick={()=>{setwindowState(state=>({...state,Resume:true}))}}
          className="icon pdf"><img src="/dock_icon/pdf.svg" alt="" /></div>
         <div onClick={()=>{window.open("https://mail.google.com/mail/krishnajith.n11@gmail.com","_blank")}}
         className="icon mail"><img src="/dock_icon/mail.svg" alt="" /></div>
         <div onClick={()=>{setwindowState(state=>({...state,Console:true}))}}
          className="icon cli"><img src="/dock_icon/cli.svg" alt="" /></div>
         <div onClick={()=>{window.open("https://calendar.google.com")}}
          className="icon calender"><img src="/dock_icon/calender.svg" alt="" /></div>
         <div onClick={()=>{window.open("https://www.linkedin.com/in/krishnajith-n-74a831305/")}}
          className="icon link"><img src="/dock_icon/link.svg" alt="" /></div>
         <div onClick={()=>{setwindowState(state=>({...state,Spotify:true}))}}
         className="icon spotify"><img src="/dock_icon/spotify.svg" alt="" /></div>
         {/* <div className="icon finder"><img src="/dock_icon/finder.png" alt="" /></div> */}
     </footer>

        )}

export default Dock;