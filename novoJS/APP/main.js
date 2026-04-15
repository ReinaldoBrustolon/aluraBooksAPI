const btn = document.querySelectorAll('.btn')
const livros = document.querySelector('#livros')


//continuar tentado resolver o problema de renderização//
btn.forEach(elementClick => {
    elementClick.addEventListener('click',()=>{
            filter(elementClick)

        if (livros.innerHTML == '') {
            livros.innerHTML = ''
            
        }
    })
});

document.addEventListener('DOMContentLoaded',searchForBooks)

async function searchForBooks() {
    
try{
    //  livros.innerHTML = ''
     const searchBooks = await fetch("https://guilhermeonrails.github.io/casadocodigo/livros.json")
     const books = await searchBooks.json()
     books.forEach(eleBooks => {
     
     livros.innerHTML += `
        <div class="livro">
        <img class="livro__imagens" src="${eleBooks.imagem}" alt="${eleBooks.alt}" > 
        <h2 class="livro__titulo">${eleBooks.titulo}</h2>
        <p class="livro__descricao">${eleBooks.quantidade}</p>
        <p class="livro__preco" id="preco">${eleBooks.preco}</p>
            <div class="tags">
            <span class="tag">${eleBooks.categoria}</span>
            </div>
        </div>`
});

}//end try
        
catch(erro) {livros.innerHTML = ` ${erro} naõ existe`} //end catch

}

function filter(elementClick) {
    
    const elementsBtn = elementClick.textContent.toUpperCase()
    const allBooks = document.querySelectorAll('.livro')
     livros.innerHTML = ''
     allBooks.forEach(itemsBooks => {
     
     categoryBook = itemsBooks.querySelector('.tag').textContent.toUpperCase()
   
     if (elementsBtn.includes(categoryBook)) {
     livros.innerHTML += `<div class="livro">${itemsBooks.innerHTML}</div>`
     } 
 });
        
 
}