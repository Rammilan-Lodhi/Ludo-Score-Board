import {useState} from 'react';
import './LudoBoard.css';
export default function LudoBoard(){
    let [moves,setMoves]=useState({blue:0,yellow:0,green:0,red:0});
    let updateBlue=()=>{
       setMoves((prevMoves)=>{
         console.log(`Moves.blue=${moves.blue}`);
        return {...prevMoves,blue:prevMoves.blue+1};
       });
    };
    let updateyellow=()=>{
       setMoves((prevMoves)=>{
         console.log(`Moves.yellow=${moves.yellow}`);
        return {...prevMoves,yellow:prevMoves.yellow+1};
       });
      // setMoves({...moves,yellow:moves.yellow+1});
    }
    let updategreen=()=>{
       setMoves((prevMoves)=>{
         console.log(`Moves.green=${moves.green}`);
        return {...prevMoves,green:prevMoves.green+1};
       });
    }
    let updatered=()=>{
       setMoves((prevMoves)=>{
         console.log(`Moves.red=${moves.red}`);
        return {...prevMoves,red:prevMoves.red+1};
       });
    }
  
    return (
        
        <div className="board">
            <b>Game Begin!</b>
            <p>Blue Moves={moves.blue} </p>
            <button onClick={updateBlue}style={{backgroundColor:"blue",color:"white"}}>+1</button>
            <p>Yellow Moves={moves.yellow}</p>
            <button onClick={updateyellow} style={{backgroundColor:"yellow",color:"white"}}>+1</button>
            <p>Green Moves={moves.green} </p>
            <button onClick={updategreen} style={{backgroundColor:"green",color:"white"}}>+1</button>
            <p>Red Moves={moves.red} </p>
            <button onClick={updatered}style={{backgroundColor:"red",color:"white"}}>+1</button>
            
        </div>
    )
}