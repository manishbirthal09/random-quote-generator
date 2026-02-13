import { useState , useEffect } from 'react';
import './App.css'
function Random(){

const[author,setAuthor] = useState('');
const[quote,setQuote] = useState('');




const quoteGenerate = async() => {
  try{
    const response = await fetch('https://dummyjson.com/quotes/random');
    const data = await response.json();
    setQuote(data.quote);
    setAuthor(data.author);
  }
  catch(error){
    console.error(error);
    setQuote("failed to load quote");
    setAuthor("failed to load author");

  }
};
useEffect(() =>{
quoteGenerate();
} ,[]);




  return(
    <div class="HomePage">
      <div class="box"><div><h1 class="Title">Random Quote Generator</h1></div>
    <div class="Quote-box"><div class="Quote">{quote}</div></div>
    <div class="author"><h3>{author}</h3></div>
    <button class="Button" onClick={quoteGenerate}>Generate Quote</button></div>
    </div>
    
  )

  
};

export default Random;
