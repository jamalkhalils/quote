const randomQuote = [
  "On Life's Balance: Life is like riding a bicycle To keep your balance you must keep moving —Albert Einstein",

  "On Perception: If you hear a voice within you say 'you cannot paint, then by all means paint and that voice will be silenced — Vincent Van Gogh",

'On Self-Worth: "No one can make you feel inferior without your consent." — Eleanor Roosevelt',


'On Resilience: "Not all those who wander are lost." — J.R.R. Tolkien',

'On Self-Worth: "No a one can make you feel inferior without your consent." — Eleanor Roosevelt',


'On Resilience: "Not be all those who wander are lost." — J.R.R. Tolkien',
];


const qouteEl = document.querySelector('#quote');
const autherEl = document.querySelector('#auther');
const buttoneEl = document.querySelector('#button');

function auto (){
const qouteIndex = Math.floor(Math.random()*6);

qouteEl.textContent = randomQuote[qouteIndex ];

console.log(qouteIndex);
}
auto ();

buttoneEl.addEventListener('click', auto);

