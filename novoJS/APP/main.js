const btn = document.querySelectorAll('.btn')
const livros = document.querySelector('#livros')

btn.forEach(elementClick => {
    elementClick.addEventListener('click',()=>{
        filter(elementClick)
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
    if (livros.innerHTML) {
        livros.innerHTML = ''
    } 

     let elementsBtn = elementClick.textContent.toUpperCase()
     const allBooks = document.querySelectorAll('.livro')
     allBooks.forEach(itemsBooks => {
     let categoryBook = itemsBooks.querySelector('.tag').textContent.toUpperCase()
   
    if (elementsBtn.includes(categoryBook)) {
      livros.innerHTML += `<div class="livro">${itemsBooks.innerHTML}</div>`
    
     }else(console.log('no includes'))
     
    })
     
}