import {emojipedia} from './emojipedia';
import './App.css'
import  Card from './Card/Card';

function App() {

  console.log (emojipedia);
  return(
    <div>
      <h1>
        <span>emojipedia</span>
      </h1>

      <dl className = "dictionary">
          {emojipedia.map(emoji => (
            <Card key = {emoji.id} emoji ={emoji.emoji} name ={emoji.name} meaning ={emoji.meaning}></Card>
          ))}
      </dl>
    </div>
  )      
}
export default App
