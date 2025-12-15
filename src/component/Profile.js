
function Avatar({props}) {     
    return (
        <img src={props.src} alt={props.name} width={props.size}/>
    );
}
// "./../props.webp"
function Card ({ children }) {
    
    return (
        <div className="card">
            {children}
        </div>
    );
};

function Profile() {
    return (
        <>
       <Card>
        <Avatar 
        props= {{
            name: "person" ,
            src: "/person.png",
            size: "100px"
        }}
        />
        <Avatar
        props= {{
            name: "person" ,
            src: "/person.png",
            size: "100px"
        }}
        />  
        </Card>
        
        <Card>
       <nav>
        <ul>
            <li>Nom : ilyas ennajy</li>
            <li>Profession : Développeur Web</li>
            <li>Ville : berkane</li>
        </ul>
       </nav>
           
        

        </Card>
        </>
    );
}
export default Profile;