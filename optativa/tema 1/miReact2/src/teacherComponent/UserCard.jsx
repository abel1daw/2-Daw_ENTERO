import React from 'react';
import PropTypes from 'prop-types';
const UserCard = ({ name, age, city }) => {
return (
<div>
<h2>{name}</h2>
<p>Edad: {age}</p>
<p>Ciudad: {city}</p>
</div>
);
};
// Validación de props
UserCard.propTypes = {
name: PropTypes.string.isRequired,
age: PropTypes.number.isRequired,
city: PropTypes.string.isRequired
};
export default UserCard;