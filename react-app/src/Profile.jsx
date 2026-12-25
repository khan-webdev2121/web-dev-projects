function Profile({name, goal}) {
    return (
        <div className="profile-card">
            <h2>Hello, I am {name}</h2>
            <p>I am learning {goal}.</p>
        </div>
    );
}

export default Profile;