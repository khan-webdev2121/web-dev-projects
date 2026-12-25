const myName = 'khan';
const myGoal = 'web Developer';
let score = 0;
const isLearning = true;


score = 10;


console.log(myName);
console.log(myGoal);
console.log(score);
console.log(isLearning);


const htmlScore =  10;
const cssScore  =  10;
const jsScore   =  5;

const totalScore = htmlScore + cssScore + jsScore;
const remainingScore = 30 - totalScore;
const doubleScore    = totalScore * 2;

console.log(totalScore);
console.log(remainingScore);
console.log(doubleScore);

console.log(`Hello, my name is ${myName}.`);
console.log(`My goal is to become a ${myGoal}.`);
console.log(`My total score is ${totalScore} out of 30`);


if (totalScore >= 20) {
    console.log('Great job! You Passed');

} else {
    console.log('Keep learning. You can do it');
}


for (let i = 1; i <= 5; i++){
    console.log(`Day ${i}: keep learning`);
}


function greetUser(name) {
    console.log(`Hello, ${name}! keep learning.`);

}

greetUser(myName);
greetUser('Ali');

function addScores(firstScore, secondScore) {
    return firstScore + secondScore;
}

console.log(addScores(10,5));


const skills = ['HTML','CSS','Javascript'];

console.log(skills[0]);
console.log(skills[1]);
console.log(skills.length);

skills.push('React');

console.log(skills[3]);
console.log(skills.length);

for (const skill of skills) {
    console.log(`I am learning ${skill}`);
}


const userProfile = {
    name: myName,
    goal: myGoal,
    score: totalScore,
    isLearning: true,
    skills: skills
};

console.log(userProfile);
console.log(userProfile.goal);
console.log(userProfile.score);
console.log(userProfile.skills);

userProfile.score = 26;
userProfile.level = 'Beginner';

console.log(userProfile.score);
console.log(userProfile.level);


// This below code is just for DOM monipulation from HTML into javascript
const mainTitle = document.querySelector('#main-title');
const introText = document.querySelector('.intro');

// Here we have jsut changed the Title of our web page
mainTitle.textContent = `Hello, I am ${userProfile.name}`;
introText.textContent = `I am learning ${skills[2] } and building websites.`;


const messageButton = document.querySelector('#message-button');
const messageText   = document.querySelector('#message-text');
// This code is how to create a button in HTML and click it how many time the code is in javascript
let clickCount = 0;

messageButton.addEventListener('click' ,function(){
    clickCount++;
    messageText.textContent = `You clicked ${clickCount} times.`;
})

const contactForm = document.querySelector('#contact-form');
const formResult  = document.querySelector('#form-result');

contactForm.addEventListener('submit', function(event){
    event.preventDefault();

    const nameValue = document.querySelector('#name').value.trim();
    const emailValue = document.querySelector('#email').value.trim();
    const messageValue = document.querySelector('#message').value.trim();

    if (nameValue === "" || emailValue === "" || messageValue === "") {
        formResult.textContent = "Please fill in all fields.";
        formResult.style.color = "red";
    } else {
        formResult.textContent = `Thank you,${nameValue}! Your message is ready.`;
        formResult.style.color = "green";
    }
});
// Here we used th map method in Arry in javascript
const lessonScore = [10,20,30];

const doubleScores = lessonScore.map(function(score ){
    return score * 2;
});


console.log(lessonScore);
console.log(doubleScores);

// Here we want to learn the filter in javascript in the below functions

const passingScores = lessonScore.filter(function(score){
    return score >= 20;
});

console.log(passingScores);

// Now we are going to learn the find functions in the below code.

const firstPassingSCore = lessonScore.find(function(score){
    return score >= 20;
});

console.log(firstPassingSCore);

// Now we want to learn Arrow Functions in the below code

const addWithArrow = (frist, second) => frist + second;

console.log(addWithArrow(10,5));

const tripleScores = lessonScore.map(score => score * 3);

console.log(tripleScores);

// Destructuring is the value from Object and Arry in the below code.

const {name: profielName, goal: profileGoal} = userProfile;

console.log(profielName);
console.log(profileGoal);

const [firstSkill, secondSkill] = skills;

console.log(firstSkill);
console.log(secondSkill);

// Now we want to learn spread this is the sign of object and Arry in the below code

const updateSkills = [...skills, "TypeScript"];

console.log(updateSkills);

const updatedProfile = {
    ...userProfile,
    score : 30
};

console.log(updatedProfile);


// Now is time for API fetch to learn it take information from the server.

async function loadUser(){
    try {
        const response = await fetch (
         "https://jsonplaceholder.typicode.com/users/1"
        );

        const user = await response.json();

        console.log(user.name);
        console.log(user.email);

    } catch (error){
        console.log("Could not load user.");
    }
}

loadUser();


// last javascript function is localStorage in the below code.

localStorage.setItem("learnerName", "khan");

const savedName = localStorage.getItem("learnerName");
console.log(savedName);

localStorage.setItem("savedSkills", JSON.stringify(skills));

const savedSkills = JSON.parse(
    localStorage.getItem("savedSkills")
);

console.log(savedSkills);


function doubleNumber(number){
    return number * 2;
}
console.log(doubleNumber(7));

function checkAge(age){
    if (age >= 18) {
    console.log("You are and adult.");
    } else {
        console.log("You are not an adult.");
    }
}

checkAge(20);
checkAge(15);
const numbers = [5, 10, 15];
let total = 0;
for (const number of numbers) {
    total += number;
}
console.log(total);
