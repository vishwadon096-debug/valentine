const yesBtn = document.getElementById('yesButton');
const noBtn = document.getElementById('noButton');
const mainGif = document.getElementById('main-gif');
const question = document.getElementById('question');

let fontSize = 1.2;

// When the 'No' button is clicked
noBtn.addEventListener('click', () => {
    // 1. Make the "Yes" button bigger
    fontSize += 0.4;
    yesBtn.style.fontSize = `${fontSize}rem`;
    yesBtn.style.padding = `${fontSize * 10}px ${fontSize * 20}px`;
    
    // 2. Change the 'No' button text to something funny
    const phrases = [
        "Are you sure?", 
        "Really??", 
        "Pookie please", 
        "Don't do this to me", 
        "I'm gonna cry...",
        "Think again!"
    ];
    noBtn.innerText = phrases[Math.floor(Math.random() * phrases.length)];
});

// When the 'Yes' button is clicked
yesBtn.addEventListener('click', () => {
    question.innerText = "Yay! See you on the 14th! ❤️";
    // Change to a happy celebration gif
    mainGif.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3Y4eGZ3bm9qZ3R4eHh4eHh4eHh4eHh4eHh4eHh4eHh4JnB0PWEmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PXM/UMf3uVChU9U20s3VAs/giphy.gif";
    noBtn.style.display = 'none'; // Hide the no button
});
