
const qouteEl = document.querySelector('#quote');
const autherEl = document.querySelector('#auther');
const buttoneEl = document.querySelector('#button');

const key ="zgt9KMnode3XhpO4qL2B2lYWSPMYTKiIR035mZgm";

const urlAPI = 'https://api.api-ninjas.com/v2/randomquotes?category';


const getQoute = () => {
fetch(urlAPI,{
  headers: {
    'X-Api-Key':key,
  },
}).then(data=>data.json()).then(item =>{
  console.log(item[0]);
  qouteEl.textContent = item[0].quote;
autherEl.textContent = item[0].author;

console.log(item)
});
};
getQoute();

buttoneEl.addEventListener('click',getQoute);

