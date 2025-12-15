function Liste_personnes (props) {
    
      const listItem = props.filter((personne) =>
        personne.profession === "developpeur web"
      )
           const developpeurs = listItem.map((personne) => 
           <li key={personne.id}>
             {personne.name} - {personne.profession}
           </li>
           ); 

     
      
      return (
        <ul>{developpeurs}</ul>
      );

}
export default Liste_personnes;