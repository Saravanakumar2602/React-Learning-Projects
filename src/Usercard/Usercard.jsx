import './Usercard.css'

const user = [
    {
    id: 1,
    name: "John Doe",
    description : "Software Engineer",
    img : "images/1.jpg",
    isOnline : true,
    skills : ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"]
    },
    {
    id: 2,
    name: "Jane Smith",
    description : "Full Stack Developer",
    img : "images/2.jpg",
    isOnline : false,
    skills : ["Python", "Django", "JavaScript", "React", "PostgreSQL"]
    },
    {
    id: 3,
    name: "Alice Johnson",
    description : "Data Scientist",
    img : "images/3.jpg",
    isOnline : true,
    skills : ["Python", "R", "Machine Learning", "Data Analysis", "TensorFlow"]
    },
    {
    id: 4,
    name: "Bob Williams",
    description : "UI/UX Designer",
    img : "images/4.jpg",
    isOnline : false,
    skills : ["Figma", "Adobe XD", "Sketch", "Photoshop", "Illustrator"]
    },
    
    
];




function User(props){
    return(
        <div className="container">
            <img className="img" src={props.img}/>
            <div className="boxx">
            <h1>{props.name}</h1>
            <p className={props.isOnline?"online":"offline"}>{props.isOnline?"Online":"Offline"}</p>
            </div>
            <p className="discription">{props.description}</p>
            <div className="skills">
                <h3>Skills</h3>
                <ul>
                    {props.skills.map((skill, index) => (
                        <li key={index}>{skill}</li>
                    ))}
                </ul>
            </div>

        </div>
    );
}


function Usercard() {
    return ( 
        <>
        {user.map((user) => (
            <User key={user.id} id={user.id} name={user.name} description={user.description} img={user.img} isOnline={user.isOnline} skills={user.skills} />
        ))}
        </>
    );
}


{/* <User id={1} name="Saravanakumar" description="Software Engineer" img="images/1.jpg" isOnline={false} skills={["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"]} /> */}

export default Usercard;

