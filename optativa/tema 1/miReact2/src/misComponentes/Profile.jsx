import React from "react";
import PropTypes from "prop-types";


export default function({ url, name, email, bio, skills }){
    return(
        <div id="cuadroJonh">
            <div id="cuadroJonhImg">
              <img src={url} alt="Goron" width={230} height={200}/>
            </div>    
            <div>
                <h1>{name}</h1>
                <label htmlFor="">{email}</label>
                <p>{bio}</p>
                <div>
                    {skills.map((skill, index) => (
                        <button key={index}>{skill}</button>
                    ))}
                </div>
            </div>
        </div>
    );
};


Profile.propTypes={
    url: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    bio : PropTypes.string.isRequired,
    skills: PropTypes.array.isRequired
};