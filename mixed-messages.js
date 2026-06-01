let greeting = ['Hey', 'Hi', 'Howdy', 'Good now', 'Greetings', 'Welcome', 'Nice to see you', 'It\'s been a while', 'Yo', 'What\'s up', 'Dear', 'Hiya', 'Ahoy'];
let action = ['Buy', 'Draw', 'Make/Craft (if possible)', 'Write a description of', 'Sell', 'Exchange', 'Play a song about', 'Find'];
let object = ['plant', 'toy', 'meal', 'narrative', 'book', 'bag', 'game', 'laptop', 'interesting rock', 'drink'];
let bye = ['All the best!', 'Best of luck!', 'Break a leg!', 'It won\'t be easy!', 'See you tomorrow!', 'I\'m sure you can do it!'];

let num = Math.floor(Math.random() * 5) + 1;

if (num === 1){
    console.log (`
    ${greeting[Math.floor(Math.random() * greeting.length)]}, User!
    You're daily task is: ${action[Math.floor(Math.random() * action.length)]} ${num} ${object[Math.floor(Math.random() * object.length)]}.
    ${bye[Math.floor(Math.random() * bye.length)]}`)
} else {
    console.log (`
    ${greeting[Math.floor(Math.random() * greeting.length)]}, User!
    You're daily task is: ${action[Math.floor(Math.random() * action.length)]} ${num} ${object[Math.floor(Math.random() * object.length)]}s.
    ${bye[Math.floor(Math.random() * bye.length)]}
`)
}