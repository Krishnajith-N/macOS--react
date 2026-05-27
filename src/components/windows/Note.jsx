import React,{useEffect, useState} from "react";
import Markdown from "react-markdown";  
import MacWindow from './Macwindow'
import './note.scss'
import SyntaxHighlighter from 'react-syntax-highlighter';
import { docco } from 'react-syntax-highlighter/dist/esm/styles/hljs';
const Note = ({ windowName, setWindowsState })=>{
    const[markdown,setmarkdown]=useState("null");

   useEffect(()=>{
         fetch("/note.txt")// fetching the note.txt file from the public folder
         .then(res=>res.text()) // converting the response to text
        .then(text=> setmarkdown(text)) // setting the markdown state to the text fetched from the file
},[])
    return(
        <MacWindow windowName="Note" setWindowsState={setWindowsState}>
            <div className="note-window">
                {markdown ? <SyntaxHighlighter language="typescript" style={docco}>{markdown}</SyntaxHighlighter> :<p>loading</p>} 
            </div>
        </MacWindow>
    )
}

export default Note 




// ------------chatgpt code--------



// import React,{useEffect, useState} from "react";
// import Markdown from "react-markdown";  
// import MacWindow from './Macwindow'

// const Note = ()=>{
//     const [markdown, setmarkdown] = useState("");

//     useEffect(()=>{
//          fetch("/note.txt")
//            .then(res=>res.text())
//            .then(text=> setmarkdown(text))
//     },[])

//     return(
//         <MacWindow>
//             <div className="note-window">
//                 {markdown ? <Markdown>{markdown}</Markdown> : <p>loading</p>} 
//             </div>
//         </MacWindow>
//     )
// }

// export default Note