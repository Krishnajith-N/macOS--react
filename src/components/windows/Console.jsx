import React from "react";  
import Terminal from 'react-console-emulator'
import MacWindow from "./Macwindow";
import "./console.scss"

const Console =({ windowName, setWindowsState }) =>{
    return(
       <MacWindow windowName="Console" setWindowsState={setWindowsState}>
           <div className="console-window">
               <Terminal
        commands={{
          about: {
            description: 'Learn about me and my portfolio.',
            usage: 'about',
            fn: () => 'Hi! I\'m Krishnajith N, a Full Stack Developer with expertise in web development. Welcome to my portfolio!'
          },
          skills: {
            description: 'Display my technical skills.',
            usage: 'skills',
            fn: () => 'Languages: JavaScript, Python, Java, SQL\nFrontend: React, HTML, CSS, SCSS\nBackend: Node.js, Express\nTools: Git, Vite, npm\nDatabases: MongoDB, PostgreSQL, MySQL'
          },
          experience: {
            description: 'View my professional experience.',
            usage: 'experience',
            fn: () => 'Full Stack Developer - Building responsive web applications\nFront-end Specialist - React, UI/UX optimization\nBackend Developer - REST APIs, database management'
          },
          education: {
            description: 'Display my education.',
            usage: 'education',
            fn: () => 'Computer Science & Technology\nRelevant Coursework: Web Development, Data Structures, Databases'
          },
          projects: {
            description: 'List my recent projects.',
            usage: 'projects',
            fn: () => 'Portfolio Website - macOS-inspired portfolio with React\nGithub Integration - Display repositories and projects\nDock Navigation - Interactive macOS-style dock\nSpotify Embed - Music showcase integration'
          },
          contact: {
            description: 'Get my contact information.',
            usage: 'contact',
            fn: () => 'GitHub: github.com/krishnajith\nPortfolio: Check the Github window\nLooking for new opportunities!'
          },
          echo: {
            description: 'Echo a passed string.',
            usage: 'echo <string>',
            fn: (...args) => args.join(' ')
          }
        }}
        welcomeMessage={'Welcome to Krishnajith N\'s Portfolio Console!\n\nType "help" to see all available commands.\n'}
        promptLabel={'me@Krishnajith:~$'}
        promptLabelStyle ={{color: "green"}}
      />
           </div>
        
       </MacWindow>
    )
}
export default Console