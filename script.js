const error = document.getElementById('error');
const btn = document.getElementsByClassName('buttons');
const count = document.getElementById('count');

let counter =1;

function updateUI(){
    count.textContent =counter;
}
function decrement(){
    if(counter===0){
       error.style.display ='block';
       return;
    }
     error.style.display = "none";
     counter--;
     updateUI();
}
function increment(){
    counter++;
    error.style.display = 'none';
    updateUI();
}
function clearCount(){
     error.style.display = "none";
    counter =1;
    updateUI();
}

// const error = document.getElementById('error');
// const count = document.getElementById('count');

// let counter = 1;

// function updateUI() {
//   count.textContent = counter;
// }

// function decrement() {
//   if (counter === 0) {
//     error.style.display = 'block';
//     return;
//   }
//   error.style.display = 'none';
//   counter--;
//   updateUI();
// }

// function increment() {
//   error.style.display = 'none';
//   counter++;
//   updateUI();
// }

// function clearCount() {
//   error.style.display = 'none';
//   counter = 0;
//   updateUI();
// }
