import './App.css';
import Header from './component/Header';
import ProfileCard from './component/ProfileCard';
import Footer from './component/Footer'; 
import Profile from './component/Profile';
import Liste_personnes from './component/Profile';
function Item({name , isPacked}){
  // if(isPacked){
  //   return <li className='item item-packed'>{name} ✔</li>
  // }else{
  //   return <li className='item'>{name} ✘</li>
  // }
  return (
    <li className="item">{name} {isPacked && '✔' }</li>
  );  

    }
function App() {
  const people = 
  [{
    id : 1,
    name : "ilyas ennajy",
    profession : "developpeur web"
  },  
  {
    id : 2,
    name : "ahmed samir",
    profession : "designer"
  },
  {
    id : 3,
    name : "sara lamine",
    profession : "manager"
  } ,
  {
    id : 4,
    name : "lina farid",
    profession : "developpeur mobile"
  },
  {
    id : 5,
    name : "youssef amine",
    profession : "data scientist"
  }
   
  ]
  ;
  return (
    <div className="App">
      <header className="App-header">
       <Header />

      </header>

      <main className="App-main">
        <ProfileCard  />
        <h5 >Voici mon avatar :</h5>
        <Profile />
        <h5>Ma liste de voyage :</h5>
        <ul>
          <Item  name="Japon"  isPacked={true} />
          <Item  name="Canada"  isPacked={true} />
          <Item  name="Italie"  isPacked={false} />
          <Item  name="Mexique"  isPacked={true} />
          <Item  name="Australie"  isPacked={false} />
        </ul>
        <h5>Liste des personnes :</h5>
        <Liste_personnes  props={people} />
      </main>

      <footer className="App-footer">
        <Footer />

      </footer>
    </div>
  );
}

export default App;
