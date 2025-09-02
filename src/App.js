import { Component } from 'react';  
import './App.css';
import './components/card-list/card-list.componet.jsx';
import { CardList } from './components/card-list/card-list.componet.jsx';
import { SearchBox } from './components/search-box/search-box.component.jsx';


class App extends Component {
  constructor() {
    super();
    this.state = {
      monsters :[
  ],
  searchFeild: ''
    };
}

componentDidMount() {fetch('https://jsonplaceholder.typicode.com/users')
.then(response => response.json())
.then(users => this.setState({monsters: users}));  
}

render() {
  const {monsters, searchFeild} = this.state;
  const filteredMonsters = monsters.filter(monster => 
    monster.name.toLowerCase().includes(searchFeild.toLowerCase())
    );
  return (
      <div className="App">
        <h1>Monsters Rolodex</h1>
        < SearchBox
         placeholder='search monsters' 
         handleChange = {e => this.setState({searchFeild: e.target.value}, () => console.log(this.state))}
       />
        <CardList monsters = {filteredMonsters}/>
      </div>
    );
  }
  }
export default App;
