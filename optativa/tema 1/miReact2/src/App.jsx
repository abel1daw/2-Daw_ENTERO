import React from 'react';
import Greeting from './teacherComponent/Greeting.jsx';
import UserCard from './teacherComponent/UserCard.jsx';
import Goron from "./img/goron_-removebg-preview.png";
import  AboutUs from './misComponentes/aboutUs.jsx';

const App = () => {
    return (
        <div>
            <Greeting name="Felipe" />
            <Greeting name="Alejandro" />
            <Greeting name="Manuel" />
        </div>
    );
};


const App2 = () => {
    return (
        <div>
            <UserCard name="Raúl Herrá" age={25} city="Sevilla" />
            <UserCard name="Román Millán" age={22} city="Córdoba" />
        </div>
    );
};


/*
const AppFussion = () => {
    return (
        <div>
            <div>
                <App />
                <br/>
                <App2/>
            </div>
            <div>
                <Profile/>
            </div>
        </div>
        
    );
};

export default AppFussion;
*/

export default function(){
    return(
        <div>
            <AboutUs/>
        </div>
    )
};