import profilePic from './assets/profile.jpg';

function Card() {
    return (
        <div className="card">
            <img className="card-img" src={ profilePic } alt="profile picture" />
            <h2 className="card-title">Pritong Dinosaur</h2>
            <p className="card-text">Im a fried dinosaur from the pan</p>
        </div>
    );
}

export default Card