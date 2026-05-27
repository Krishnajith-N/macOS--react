import React from "react";
import MacWindow from "./Macwindow";
import './resume.scss'


const Resume = ({ windowName, setWindowsState })=>{
    return(
        <MacWindow windowName='Resume' setWindowsState={setWindowsState}>
            <div className="resume-window">
               <embed src="/resume.pdf" frameborder="0" />
               <div className="resume-download">
                   <a href="/resume.pdf" download="resume.pdf" className="download-button">
                       Download Resume
                   </a>
               </div>
            </div>
        </MacWindow>
    )
}

export default Resume