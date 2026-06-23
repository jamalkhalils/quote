const randomQuotes = [
  {
    quote: "Life is like riding a bicycle. To keep your balance, you must keep moving.",
    author: "Albert Einstein"
  },

  {
    quote: "If you hear a voice within you say 'you cannot paint', then by all means paint and that voice will be silenced.",
    author: "Vincent Van Gogh"
  },

  {
    quote: "No one can make you feel inferior without your consent.",
    author: "Eleanor Roosevelt"
  },

  {
    quote: "Not all those who wander are lost.",
    author: "J.R.R. Tolkien"
  },

  {
    quote: "No one can make you feel inferior without your consent.",
    author: "Eleanor Roosevelt"
  },

  {
    quote: "Not all those who wander are lost.",
    author: "J.R.R. Tolkien"
  }
];


const qouteEl = document.querySelector('#quote');
const autherEl = document.querySelector('#auther');
const buttoneEl = document.querySelector('#button');

function auto (){
const qouteIndex = Math.floor(Math.random()*randomQuotes.length);

qouteEl.textContent = randomQuotes[qouteIndex].quote;

autherEl.textContent = randomQuotes[qouteIndex].author;

console.log(qouteIndex);
}
auto ();

buttoneEl.addEventListener('click', auto);

console.log(randomQuotes);