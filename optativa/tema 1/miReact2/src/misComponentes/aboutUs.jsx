import Profile from './Profile.jsx';
import Goron from "../img/goron_-removebg-preview.png";
import noGoron from "../img/Il-Doner-Kebab-Vegetariano.jpg";
import noGoron2 from "../img/images-removebg-preview.png";
import defaultImg from "../img/Screenshot from 2025-10-15 11-50-31.png"; 

let array;

export default function(){
    return (
        <div>
            <header>
                <h1>About Us</h1>
            </header>
            <div className="profiles-container">
    {array =   [<Profile
                    url={Goron??defaultImg}
                    name="John Doe"
                    email="johndoe@example.com"
                    bio="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                    skills={["JavaScript", "React", "CSS", "Node.js"]}
                    isPremiun={true}
                />,
                <Profile
                    url={noGoron??defaultImg}
                    name="Jane Smith"
                    email="janesmith@example.com"
                    bio=""
                    skills={["HTML", "CSS", "React"]}
                    isPremiun={false}
                />,
                <Profile
                    url={noGoron2??defaultImg}
                    name="Mike Johnson"
                    email="mikejohnson@example.com"
                    bio="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                    skills={[]}
                    isPremiun={false}
                />]}
            </div>
        </div>
        
    );
};

function name(params) {
    return array; 
}