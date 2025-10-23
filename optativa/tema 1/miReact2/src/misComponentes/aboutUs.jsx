import Profile from './Profile.jsx';
import Goron from "../img/goron_-removebg-preview.png";

export default function(){
    return (
        <div>
            <header>
                <h1>About Us</h1>
            </header>
            <div className="profiles-container">
                <Profile
                    url={Goron}
                    name="John Doe"
                    email="johndoe@example.com"
                    bio="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                    skills={["JavaScript", "React", "CSS", "Node.js"]}
                />
                <Profile
                    url={Goron}
                    name="Jane Smith"
                    email="janesmith@example.com"
                    bio="Front-end developer with passion for UI/UX."
                    skills={["HTML", "CSS", "React"]}
                />
                <Profile
                    url={Goron}
                    name="Mike Johnson"
                    email="mikejohnson@example.com"
                    bio="Backend developer focused on APIs and databases."
                    skills={["Node.js", "Express", "MongoDB"]}
                />
            </div>
        </div>
    );
};
