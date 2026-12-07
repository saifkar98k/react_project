import './Welcome.css';

function Welcome({ user }) {
  return (
    <>
    <div id="container">
      {user.map((item, index) => (
        <div className="user-card" key={index}>
          <div className="card-header">
            <h1>Welcome, {item.name}!</h1>
            <span className="badge">{item.role}</span>
          </div>
          <p className="bio">{item.bio}</p>
          <div className="details">
            <h3><span>Age:</span> {item.age}</h3>
            <h3><span>Interest:</span> {item.interest}</h3>
            <h3><span>Location:</span> {item.location}</h3>
          </div>
        </div>
      ))}
    </div>

    
    </>
  );
}

export default Welcome;