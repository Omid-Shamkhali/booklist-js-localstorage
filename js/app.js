let inputTitle=document.querySelector('#title')
let inputAuthor=document.querySelector('#author')
let inputYear=document.querySelector('#year')
let BtnAddBook=document.querySelector('.btn')

var bookList=[]
function addBookFunc(event){
    event.preventDefault()
    let bookListItem={
    title:inputTitle.value,
    author:inputAuthor.value,
    year:inputYear.value
   }
   let bookList=JSON.parse(localStorage.getItem('library')) || [];
   bookList.push(bookListItem)
   localStorage.setItem('library',JSON.stringify(bookList))
   //addElemItem(bookList)
   let tbodyTag=document.querySelector('#book-list')
   let trTag=document.createElement('tr')
   let thTag1=document.createElement('th')
   let thTag2=document.createElement('th')
   let thTag3=document.createElement('th')
   thTag1.innerHTML=inputTitle.value;
   thTag2.innerHTML=inputAuthor.value;
   thTag3.innerHTML=inputYear.value;
   trTag.append(thTag1,thTag2,thTag3)
   tbodyTag.append(trTag)

    inputTitle.value='';
    inputAuthor.value='';
    inputYear.value='';
}


function addElemItem(bookList){
    let tbodyTag=document.querySelector('#book-list')
 
    for(var i=0 ; i< bookList.length;i++ ){
        let trTag=document.createElement('tr')
        let thTag1=document.createElement('th')
        let thTag2=document.createElement('th')
        let thTag3=document.createElement('th')
        thTag1.innerHTML=bookList[i].title;
        thTag2.innerHTML=bookList[i].author;
        thTag3.innerHTML=bookList[i].year;
        trTag.append(thTag1,thTag2,thTag3)
        tbodyTag.append(trTag)
    }
    }


    function reloadList(){
        let savedBookList=JSON.parse(localStorage.getItem('library')) || []; 
        addElemItem(savedBookList)
    }
BtnAddBook.addEventListener('click',addBookFunc)
window.addEventListener('load',reloadList)
