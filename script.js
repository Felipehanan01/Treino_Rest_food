const menu = document.getElementById("menu")
const cartBtn = document.getElementById("cart-btn")
const CartModal = document.getElementById("cart-modal")
const CartItemsContainer = document.getElementById("cart-items")
const CartTotal = document.getElementById("cart-total")
const CheckoutBtn = document.getElementById("checkout-btn")
const CloseModalbtn = document.getElementById("close-modal-btn")
const cartCounter = document.getElementById("cart-count")
const addressInput = document.getElementById("addres")
const addredWarn = document.getElementById("addres-warn")

let cart = [];

//ABRIR O MODAL DO CARRINHO
cartBtn.addEventListener("click", function(){
    CartModal.style.display = "flex"
})

//FECHAR O CARRINHO
CartModal.addEventListener("click", function(event){
    if (event.target === CartModal){
        CartModal.style.display = "none"
    }

})
CloseModalbtn.addEventListener("click", function(){
    CartModal.style.display = "none"
})

menu.addEventListener("click", function(event){
    let parentButton = event.target.closest(".add-to-cart-btn")
    if (parentButton){
        const name = parentButton.getAttribute("data-name")
        const price = parseFloat(parentButton.getAttribute("data-price"))
        addtocart(name, price)

       
    }
})

// FUNÇÃO PARA ADICIONAR NO CARRINHO

function addtocart(name, price){
    const existingItem = cart.find(item => item.name === name)
    if (existingItem){
        existingItem= quantity += 1
       
    }else{
        cart.push({
            name,
            price,
            quantity:1,
        })
    }


    updateCartModal()
}


function updateCartModal(){
    CartItemsContainer.innerHTML="";
    let total = 0;

    cart.forEach(item => { 
        const cartItemElement = document.createElement("div");


        cartItemElement.innerHTML =`
        <div>
            <div>
                <p>${item.name}</p>
                <p>${item.quantity}</p>
                <p>R$ ${item.price}</p>
            </div>
            <div>
                <button>
                    Remover
                </button>
            </div>
        </div>
        `
        CartItemsContainer.appendChild(cartItemElement)
    })
}