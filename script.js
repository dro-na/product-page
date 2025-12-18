const active = document.querySelector('nav');
const button = document.querySelector('.menu-toggle');
const openBtn = document.querySelector('.open');
const closeBtn = document.querySelector('.close');

let isOpen = false;

button.onclick = function () {
  const isOpen = active.classList.toggle('active');

  openBtn.style.display = isOpen ? 'none' : 'inline';
  closeBtn.style.display = isOpen ? 'inline' : 'none';
};


const minus = document.getElementById('decreaseQuantity');
const plus = document.getElementById('increaseQuantity');
const count = document.getElementById('quantity');

let value = 1;
minus.onclick = function() {
    if(value > 1){
        value--;
        count.value = value;
    }
}

plus.onclick = function() {
    value++
    count.value = value;
}
