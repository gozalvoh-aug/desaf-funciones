


letra.addEventListener('keydown', (evento)=>{
    if(evento.key == 'a' || evento.key == "A"){
        console.log("Estoy apretando la A")
        document.querySelector('#key').style.backgroundColor = 'pink'
    }
    if(evento.key == 's'|| evento.key == "S"){
        console.log("Estoy apretando la S")
        document.querySelector('#key').style.backgroundColor = 'orange'
    }
    if(evento.key == 'd'|| evento.key == "D"){
        console.log("Estoy apretando la D")
        document.querySelector('#key').style.backgroundColor = '#B2FFFF'
    }  
})

azul.addEventListener('click', ()=>{
    document.querySelector('#azul').style.backgroundColor = 'blue'
    console.log("Le estoy haciendo click al azul")
})

rojo.addEventListener('click', ()=>{
    document.querySelector('#rojo').style.backgroundColor = 'red'
    console.log("Le estoy haciendo click al rojo")
})
verde.addEventListener('click', ()=>{
    document.querySelector('#verde').style.backgroundColor = 'green'
    console.log("Le estoy haciendo click al verde")
})
amarillo.addEventListener('click', ()=>{
    document.querySelector('#amarillo').style.backgroundColor = 'yellow'
    console.log("Le estoy haciendo click al amarillo")
})


