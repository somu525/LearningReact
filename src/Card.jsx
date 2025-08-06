//component,click,props,propTypes,defaultProps
import profile from './assets/profile.png';
import PropTypes from 'prop-types';
function Card(props){
    const handleClick = (e) => e.target.style.display = "none";
    console.log(props)
    return(
        <div className="card" onClick={(e)=> handleClick(e)}>
            <img className="cardimg" src={profile} alt="Profile pic"></img>
            <h2>{props.name}</h2>
            <p>{props.count}</p>
        </div>
    );
}
Card.propTypes = {
    name: PropTypes.string,
    count: PropTypes.number,
}
Card.defaultProps = {
    name: "Default Name",
    count: 0,
}
export default Card;