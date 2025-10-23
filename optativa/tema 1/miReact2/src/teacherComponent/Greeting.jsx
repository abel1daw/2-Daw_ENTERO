const Greeting = ({ name }) => {
return <h1>Hola, {name}!</h1>;
};
// Props por defecto
Greeting.defaultProps = {
name: 'Invitado'
};
export default Greeting;