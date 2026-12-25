import {useState} from "react";
interface ProfileCardProps {
    name: string;
    goal: string;
    age: number;
}

function ProfileCard({ name, goal, age }: ProfileCardProps) {
    const [likes, setLikes] = useState<number>(0);
    return (
        <section className="profile-card">
            <h2>{name}</h2>
            <p>Goal: {goal}</p>
            <p>Age: {age}</p>
            <button onClick={() => setLikes(likes + 1)}>
                Likes: ({likes})
            </button>
        </section>
    );
}



export default ProfileCard;