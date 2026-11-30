let count = 0;
function addToCart(){
  count++;
  let el = document.getElementById("cartCount");
  if(el) el.innerText = count;
  alert("Added to Cart! Total Items: " + count);
}

function filterItems(cat){
  let cards = document.querySelectorAll(".card");
  cards.forEach(c=>{
    if(cat==="all" || c.dataset.cat===cat){
      c.style.display="block";
    } else {
      c.style.display="none";
    }
  });
}



function showMenu(id, btn){
  // saare sections chupao
  document.querySelectorAll('.menu-section').forEach(s => s.classList.remove('active-section'));
  // sirf click wala dikhao
  document.getElementById(id).classList.add('active-section');

  // buttons ka color badlo
  document.querySelectorAll('.tabs button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function addToCart(item){
  count++;
  document.getElementById('cart').innerText = count + ' items - ' + item + ' added!';
  alert(item + ' added to cart!');
} 

function sendMessage(event){
  event.preventDefault();
  let name = document.getElementById('name').value;
  document.getElementById('success').innerText = "Thank you " + name + " I received your message , we will meet soon! ";
  alert("Message Sent Successfully!");
  document.querySelector('form').reset();
}

{
  const filterBtns = document.querySelectorAll('.filters button');
  const cards = document.querySelectorAll('.product-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const category = card.getAttribute('data-category') || "";
        if (filter === 'all' || category.includes(filter)) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });
}

{
  const filterBtns = document.querySelectorAll('.filters button');
  const cards = document.querySelectorAll('.product-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const categories = (card.getAttribute('data-category') || "").toLowerCase().split(" ");
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });
}

{
  const filterBtns = document.querySelectorAll('.filters button');
  const cards = document.querySelectorAll('.product-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const categories = (card.getAttribute('data-category') || "").toLowerCase().split(" ");
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });
}