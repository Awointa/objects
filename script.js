// function Book (title, author, pages, read){

//     if (!new.target){
//         throw Error("constructor was not called 'with' new keyword")
//     }

//     this.title = title;
//     this.author = author;
//     this.pages = pages;
//     this.read = read;

//     this.info = function(){
//         return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read}`
//     }
// }

// const theHobbit = new Book("The Hobbit", "J.R.R Toolkien", 299, "not read yet");
// console.log(theHobbit.info());


const showDialog = document.querySelector('#showForm');
const formDialog = document.querySelector('#formDialog');
const submitButton = document.querySelector('#bookForm');
const bookList = document.querySelector('#list');


const myLibrary = [];

showDialog.addEventListener("click", ()=>{
    formDialog.showModal();
});

function addBookToLibrary(id, title, author, pages, read) {
    // take params, create a book then store it in the array
    let newBook =  new Book(id, title, author, pages, read);
    myLibrary.push(newBook);  
  }

  function deleteBook(id){
    const index = myLibrary.findIndex(book => book.id === id);
    myLibrary.splice(index, 1);
    renderLibrary();
  }

function renderLibrary(){
    bookList.innerHTML = "";

    myLibrary.forEach(book => {
        const li = document.createElement('li');
    
        li.dataset.id = book.id;

        li.innerHTML = ` <div>Name: ${book.title}</div>
            <div>Author: ${book.author}</div>
            <div>Pages: ${book.pages}</div>
            <div>Read: ${book.read}</div>
            <button class="deleteBtn">Delete</button>
            <button class="toggleRead">Toggle Read</button>`;

        bookList.appendChild(li);            

         const deleteBtn = li.querySelector('.deleteBtn');
        deleteBtn.addEventListener("click", () => {
            deleteBook(book.id);
        });

        const toggleBtn = li.querySelector('.toggleRead')
        toggleBtn.addEventListener("click", ()=>{
            book.toggleRead();
            renderLibrary();
        })
    });
}  

submitButton.addEventListener("submit", (e)=>{
    e.preventDefault();
    const authur = document.querySelector('#authur').value;
    const title = document.querySelector('#title').value;
    const pages = document.querySelector('#pages').value;
    const read = document.querySelector('#read')?.value||"not read yet";

    addBookToLibrary(crypto.randomUUID(),title, authur, pages, read);

    renderLibrary();
    formDialog.close();
    bookForm.reset();
});

function Book(id, title, author, pages, read) {
 this.id = id;
 this.title = title;
 this.author = author;
 this.pages = pages;
 this.read = read;
}

Book.prototype.toggleRead = function(){
    if (this.read == "completed"){
        this.read = "not read yet"
    }else {
        this.read = "completed"
    }
}

addBookToLibrary(crypto.randomUUID(), "The Hobbit", "J.R.R Tolkien", 299, "not read yet");
addBookToLibrary(crypto.randomUUID(), "The Republic", "Plato", 400, "completed")

renderLibrary();