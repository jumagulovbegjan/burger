const products = {
    crazy: {
        name: "Crazy",
        price: 31000,
        img: 'images/products/burger-1.png',
        amount: 0,
        get totalSum(){
            return this.price * this.amount
        }
    },
    light: {
        name: "Light",
        price: 26000,
        img: 'images/products/burger-2.png',
        amount: 0,
        get totalSum(){
            return this.price * this.amount
        }
    },
    cheeseburger: {
        name: "CheeseBurger",
        price: 31000,
        img: 'images/products/burger-3.png',
        amount: 0,
        get totalSum(){
            return this.price * this.amount
        }
    },
    dburger: {
        name: "dBurger",
        price: 24000,
        img: 'images/products/burger-4.png',
        amount: 0,
        get totalSum(){
            return this.price * this.amount
        }
    }
}

const productBtns = document.querySelectorAll('.wrapper__list-btn')
      basketBtn = document.querySelector('.wrapper__navbar-btn')
      closeBasketModal = document.querySelector('.wrapper__navbar-close')
      basketChecklist = document.querySelector('.wrapper__navbar-checklist')
      totalPriceBasket = document.querySelector('.wrapper__navbar-totalprice')
      basketBtnCount = document.querySelector('.warapper__navbar-count')
      basketBtnShop = document.querySelector('.wrapper__navbar-bottom')
      basketModal = document.querySelector('.wrapper__navbar-basket')
      print__body = document.querySelector('.print__body')
      print__footer = document.querySelector('.print__footer')

      
productBtns.forEach(btn => {
    btn.addEventListener('click', function () {
        plusOrMinus(this) // this ga biz bosgan btn tushvotti, va uni plusOrMinus ga jonatvommiz
        // Hoisting
    })
})

function plusOrMinus(btn) {
    let parent = btn.closest('.wrapper__list-card') // boskan knopkani otasini ovomiz
    let parentId = parent.getAttribute('id') // otasini id sini ovomiz
    products[parentId].amount++ // boskan knopkani otasidagi IDsiga qarab "amount" kalitini 1ga kopaytirvomiz

    basket()
}

function basket() {
    const orderedProducts = [] // bu yerga zakaz qilingan burgerlar tushadi
    let totalCount = 0 // bu yerga ummumiy zakazlar soni tushadi

    for (const key in products) {
        const po = products[key]
        const productCard = document.querySelector(`#${po.name.toLowerCase()}`)
        const parentIndecator = productCard.querySelector('.wrapper__list-count')

        if (po.amount) {
            orderedProducts.push(po)
            basketBtnCount.classList.add('active')
            // totalCount = totalCount + po.amount
            totalCount += po.amount
            parentIndecator.classList.add('active')
            parentIndecator.innerHTML = po.amount
        } else {
            parentIndecator.classList.remove('active')
            parentIndecator.innerHTML = 0
        }
    }
    basketBtnCount.innerHTML = totalCount
    basketChecklist.innerHTML = ''

    for (let i = 0; i < orderedProducts.length; i++) {
        basketChecklist.innerHTML += cardItemBurger(orderedProducts[i])
    }

    totalPriceBasket.innerHTML = totalSummBurgers()
}

function cardItemBurger(orderedBurger) {
    const {name, totalSum: price, img, amount} = orderedBurger
    return `
        <div class="wrapper__navbar-product">
            <div class="wrapper__navbar-info">
                <img class="wrapper__navbar-productImage" src="${img}" alt="">
                <div>
                    <h4 class="wrapper__navbar-infoName">${name}</h4>
                    <span class="wrapper__navbar-infoPrice">${price} UZS</span>
                </div>
            </div>
            <div class="wrapper__navbar-option" id="${name.toLowerCase()}-option">
                <button class="wrapper__navbar-symbol fa-minus" data-symbol="-">-</button>
                <button class="wrapper__navbar-count">${amount}</button>
                <button class="wrapper__navbar-symbol fa-plus" data-symbol="+">+</button>
            </div>
        </div>
    `
}

function totalSummBurgers() {
    let total = 0
    for (const key in products) {
        total += products[key].totalSum
    }
    return total + ' UZS'
}

basketBtn.addEventListener('click', function () {
    basketModal.classList.add('active')
})

closeBasketModal.addEventListener('click', function () {
    basketModal.classList.remove('active')
})

window.addEventListener('click', function (e) {
    const btn = e.target
    if (btn.classList.contains('wrapper__navbar-symbol')) {
        const attr = btn.getAttribute('data-symbol')
        const parent = btn.closest('.wrapper__navbar-option')
        if (parent) {
            const idProduct = parent.getAttribute('id').split('-')[0]
            if (attr == '-') products[idProduct].amount--
            else products[idProduct].amount++
            basket()
        }
    }
})

basketBtnShop.addEventListener('click', function () {
    print__body.innerHTML = ''
    let totalPrice = 0
    for (const key in products) {
        const {name, totalSum: price, amount} = products[key]
        totalPrice += price
        if (amount) {
            print__body.innerHTML += `
            <div class="print__body-item">
                <p class="print__body-item_name">
                    <span>Товар: ${name}(${amount})</span>
                    <span>Цена: ${price} UZS</span>
                </p>
            </div>
            `
        }
    }
    print__footer.innerHTML = `Общая цена: ${totalPrice} UZS`
    window.print()
})