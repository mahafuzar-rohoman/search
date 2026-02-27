

let userValue = prompt("found out phone ").toLowerCase() 

const phones = [
    {
        brand : "Samsung",
        model : "Galaxy s21",
        price : 85000, 
        storage : 128,
        battery : 4000,
        is5G : true
    },
    {
        brand : "techno Spark", 
        model : "win max techno sperk ",
        price : 17000,
        storage : 68,
        battery : 6000,
        is4G : true,
    },
    {
        brand: "Apple",
        model: "iPhone 14",
        color: "Midnight",
        storage: 256,
        price: 120000 ,
        battery : 6500,
    },
    {
        brand : "Xiaomi", 
        model : "Redmi note 12",
        color : "blue" ,
        storage : 128,
        price : 25000,
    },
    {
        brand : "Vivo", 
        model : " vivo 12 pro max",
        color : " white", 
        storage: 60, 
        price : 27000,

    }

] 

const findingFunction = (phones, search) => { 
    let storPhone = []
    for (let i of phones) {
        if(i.brand.toLowerCase().includes(search.toLowerCase())) {
            storPhone.push(i)
        } 
        
    } 
    return storPhone
} 

 let searchResult = findingFunction (phones, userValue) 
 console.log(searchResult)

 const ollPhoneStor = document.querySelector(".ollPhoneStor") ;
 let freg = document.createDocumentFragment() 
 
 searchResult.forEach(phone => {
    let div = document.createElement("div") 
    div.innerHTML = `
      <p> brand :${phone.brand}  </p>
       <P> model : ${phone.model} </p>
       <p> color : ${phone.color} </p> 
       <p> storage: ${phone.storage} </P>
       <p> price :  ${phone.price} </p>
    
    
    ` 
    freg.appendChild(div)
    
 }) 
 ollPhoneStor.appendChild(freg)




 //TODO practice exzample  

//  const ollPhoneStor = document.querySelector(".ollPhoneStor")
// let freg = document.createDocumentFragment()

// searchResult.forEach(phone => {
//     let div = document.createElement("div")
//     div.innerHTML = `
//         <h3>${phone.brand}</h3>
//         <p>Model: ${phone.model}</p>
//         <p>Price: ${phone.price}</p>
//         <hr>
//     `
//     freg.appendChild(div)
// })

// ollPhoneStor.appendChild(freg)