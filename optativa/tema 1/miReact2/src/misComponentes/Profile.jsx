import React from "react";
import PropTypes from "prop-types";


let Profile=({ url, name, email, bio, skills,isPremiun })=>{
    let premiun=isPremiun?{borderColor: "red"}:{borderColor: "black"};
    
    if (bio!=null&&bio=="") {
        bio=null;
    }
    
    return(
        <div id="cuadroJonh" style={premiun}>
            <div id="cuadroJonhImg">
              <img src={url} alt="foto" width={230} height={200}/>
            </div>    
            <div>
                <h1>{name}</h1>
                <label htmlFor="">{email}</label>
                <p>{bio??"Este usuario no ha añadido una bio aún."}</p>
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
    isPremiun: PropTypes.bool.isRequired,
//    bio : PropTypes.string.isRequired,
    skills: PropTypes.array.isRequired
};

export default Profile;