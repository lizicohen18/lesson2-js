//part b
const book={
    price:34,
    pages:700,
    author:"lizi",
    title:"return home"
    
};
console.log(`${book.price} ${book.pages} ${book.author} ${book.title}`);
book.inStock=true;
book.price=74;
const printUser = myUser => {
    const card = `<div style="color:'blue'}">
        <h2>${myUser.title}</h2>
        <p>${myUser.author}</p>
        <p>${myUser.pages} עמודים</p>
        <p>${myUser.price} shekels</p>
    </div>`;

    document.body.innerHTML += card;
};
console.log(printUser(book));
