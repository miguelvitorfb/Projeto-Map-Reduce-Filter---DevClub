let myLi = ``
let click = 0
let clickVegano = 0
const mostrarHamburguer = () => {
    clickVegano = 0
    const list = document.querySelector("ul");
    myLi = ``
    click++
    const opcoes = menuOptions.forEach(x => {
        myLi += `
        <li>
            <img src=${x.src}>
            <p>${x.name}</p>
            <p class="item-price">R$${x.price.toFixed(2)}</p>
        </li>
        
`
    });
    list.innerHTML = myLi
}

const desconto = () => {

    if (clickVegano > 0) {
        const itemPrice = document.querySelectorAll(".item-price")

        if (click == 0) {
            alert(`Mostre os hamburgers primeiro`)
        }
        else {
            const bestPrice = menuOptions.filter(x => x.vegan).map((x, y) => itemPrice[y].innerHTML = `R$${(x.price * 0.9).toFixed(2)}`
            )
        }
    }
    else {
        const itemPrice = document.querySelectorAll(".item-price")

        if (click == 0) {
            alert(`Mostre os hamburgers primeiro`)
        }
        else {
            const bestPrice = menuOptions.map((x, y) => itemPrice[y].innerHTML = `R$${(x.price * 0.9).toFixed(2)}`
            )
        }
    }
}

const soma = () => {
    myLi = ``
    click = 0
    let i = 0
    const list = document.querySelector("ul")

    const somou = menuOptions.reduce((acc, value) => {
        i += value.price
    }, 0)
    list.innerHTML = `<li>
 <img src="./assets/19962658.jpg" alt="">
            <p>A soma total de todos os hamburgers é R$${i.toFixed(2)}</p>
        </li>`
}


const vegano = () => {
    myLi = ``
    clickVegano++
    click++
    const list = document.querySelector("ul")

    const filtrarVegan = menuOptions.filter(x => x.vegan ? myLi += `<li>
            <img src=${x.src}>
            <p>${x.name}</p>
            <p class="item-price">R$${x.price.toFixed(2)}</p>
        </li>` : null)

    list.innerHTML = myLi
}