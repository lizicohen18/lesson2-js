//part b
const book = {
    price: 34,
    pages: 700,
    author: "lizi",
    title: "return home"

};
console.log(`${book.title} - ${book.pages}`);
book.inStock = true;
book.price = 74;
const printUser = myUser => {
    return `<div style="color:blue" >
        <h2>${myUser.title}</h2>
        <p>${myUser.author}</p>
        <p>${myUser.pages} עמודים</p>
        <p>${myUser.price} shekels</p>
    </div>`;
};

printUser(book);

const createBook = (title, author, pages, price = 50)=>{
    return ({
        price: price,
        pages: pages,
        author: author,
        title: title,
    }
    );
}
const book2 = createBook("שלום", "מיה קינן", 388);
document.body.innerHTML = printUser(book) + printUser(book2) + `<button onclick="giveDiscount()"> discount</button>`;
function discount(b, percent){
    b.price = b.price * (1 - percent / 100);
}
function giveDiscount(){
    discount(book,5);
document.body.innerHTML = printUser(book) + printUser(book2) + `<button onclick="giveDiscount()"> discount</button>`;
}
let x = 5;

function addOne(n) {
  n = n + 1;
}

addOne(x);
console.log(x);