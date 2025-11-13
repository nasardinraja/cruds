let title=document.getElementById('title');
let price=document.getElementById('price');
let taxs=  document.getElementById('taxs');
let discount=document.getElementById('discount');
let ads=document.getElementById('ads');
let total=document.getElementById('total');
let count=document.getElementById('count');
let category=document.getElementById('category');
let create=document.getElementById('create');

let mode='create'
let tmp;

// gettotal
function gettolat(){
    if (price.value !=''){
       let resulte  = (+price.value + +taxs.value + +ads.value)- +discount.value;
       total.innerHTML=resulte;
       total.style.backgroundColor='green'
    }else{
        total.innerHTML='';
        total.style.backgroundColor='red'

    }
}
//create data
var dataPro;
if (localStorage.prodacte !=null){
    dataPro=JSON.parse(localStorage.prodacte)
}else{
    dataPro=[];
   

}
 

create.onclick = function(){
    let nowPro={
        title:title.value.toLowerCase(),
        price:price.value,
        taxs:taxs.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        category:category.value.toLowerCase(),
        count:count.value,
    }
    if((title.value=='') || (price.value=='') ||(taxs.value=='')|| (ads.value=='')||(discount.value=='')||(category.value=='') ){
        alert(' apply all chon')
        
        
    }else{
                if(mode==='create'){
            if (nowPro.count>1){
                for(let i=0 ;i <nowPro.count ;i++){
                    dataPro.push(nowPro);
                   
                }
                 showNotification("success", " tasks have been  add");
            }else{
                    dataPro.push(nowPro);
                    
                } 
            }else{
                dataPro[tmp]=nowPro;
                count.style.display='block';
                create.innerHTML='create';
                showNotification("success", " tasks have been update");

            } 
    }
   
    
    

    //save data
    localStorage.setItem('prodacte',  JSON.stringify(dataPro));
    clearData();
    ReadData();
}
// clearData
function clearData(){
    title.value='';
    price.value='';
    taxs.value='';
    ads.value='';
    discount.value='';
    count.value='';
    category.value='';
    total.innerHTML='';

    // read data
}
function ReadData(){
    gettolat();
    let tablue='';
    for (let i = 1; i< dataPro.length ;i++){
       tablue +=`
            <tr>
                    <td>${i}</td>
                    <td>${dataPro[i].title}</td>
                    <td>${dataPro[i].price}dh</td>
                    <td>${dataPro[i].taxs}</td>
                    <td>${dataPro[i].ads}</td>
                    <td>${dataPro[i].category}</td>
                    <td>${dataPro[i].total}</td>
                    <td><button  onclick="update(${i})" id="update">update</button></td>
                    <td><button onclick="DeleteDate(${i}) "  id="delete">delete</button></td>
                   </tr>
          
                   `



}


document.getElementById('tbody').innerHTML=tablue;
const DeleteAll=document.getElementById('DeleteAll');
if(dataPro.length >0){
    DeleteAll.innerHTML =`<button onclick="DeleteAll()">deleteAll (${dataPro.length})</button>`;
}else{
    DeleteAll.innerHTML=''
}

}

ReadData();

//deleate
function  DeleteDate(i){
   dataPro.splice(i,1);
   localStorage.prodacte= JSON.stringify(dataPro);
   ReadData();
   showNotification("error", " tasks have been delete it");
   

}

//deleAll
function DeleteAll(){
     if (confirm("Are you sure you want to delete all tasks?")) {
       localStorage.clear();
     dataPro.splice(0);
     ReadData();
      showNotification("error", "All tasks have been cleared");
   
     
    }
   

}
//update
function update(i){
    scroll({
        top:0,
        behavior:'smooth'

    });
    title.value=dataPro[i].title;
    price.value=dataPro[i].price;
    taxs.value=dataPro[i].taxs;
    ads.value=dataPro[i].ads;
    gettolat();
    count.style.display='none'
    discount.value=dataPro[i].discount;
    category.value=dataPro[i].category;
    create.innerHTML='Update'
    tmp=i;
    mode='update';
    
    
    

}

let searchM='title';
function searchMoode(id){
    searchh=document.getElementById('search')
    if(id==='searchtitle'){
       
       searchM='title';
        searchh.placeholder='serach By title';

    }else{
      
        searchM='category';
         searchh.placeholder='serach By categry';
    }

    searchh.focus();
    searchh.value='';
    ReadData();
}
// searchData

function  searchData(value){
    let tablue='';
    for (let i =0 ;i< dataPro.length;i++){
        if (dataPro[i].title.includes(value.toLowerCase())){
             tablue +=`
            <tr>
                    <td>${i}</td>
                    <td>${dataPro[i].title}</td>
                    <td>${dataPro[i].price}dh</td>
                    <td>${dataPro[i].taxs}</td>
                    <td>${dataPro[i].ads}</td>
                    <td>${dataPro[i].category}</td>
                    <td>${dataPro[i].total}</td>
                    <td><button  onclick="update(${i})" id="update">update</button></td>
                    <td><button onclick="DeleteDate(${i}) "  id="delete">delete</button></td>
                   </tr>
          
                   `

        }else if (dataPro[i].category.includes(value.toLowerCase())) {
            
             tablue +=`
                    <tr>
                            <td>${i}</td>
                            <td>${dataPro[i].title}</td>
                            <td>${dataPro[i].price}dh</td>
                            <td>${dataPro[i].taxs}</td>
                            <td>${dataPro[i].ads}</td>
                            <td>${dataPro[i].category}</td>
                            <td>${dataPro[i].total}</td>
                            <td><button  onclick="update(${i})" id="update">update</button></td>
                            <td><button onclick="DeleteDate(${i}) "  id="delete">delete</button></td>
                        </tr>
                
                        `

        }
    }
    
    document.getElementById('tbody').innerHTML=tablue;

}
function showNotification(type, text) {
 let layout = "bottomLeft";
if (type === "success") {
  layout = "bottomRight";
}

new Noty({
  type,
  text: `<i class="check icon"></i> ${text}`,
  layout,
  timeout: 1000,
  closeWith: ["click"],
  progressBar: true,
  theme: "metroui",
}).show();

}

