const limit = 9
const prevBtn = document.getElementById('prev-page')
const nextBtn = document.getElementById('next-page')

async function fecthProducts(page) {
    const pageNum = !page ? 1 : parseInt(page)
    const response = await fetch(`http://localhost:3000/products?_limit=${limit}&_page=${pageNum}`, {
        method: "GET"
    })
    const products = await response.json()
    const productsQuantity = response.headers.get("X-Total-Count");

    nextBtn.addEventListener('click', () => {
        if (page >= Math.ceil(productsQuantity / limit)) return
        const nextPage = parseInt(page) + 1
        window.location.href = `?page=${nextPage}`
    })

    prevBtn.addEventListener('click', () => {
        if (page <= 1) return
        window.location.href = `?page=${page - 1}`
    })

    renderCards(products)
    renderPagination(pageNum, productsQuantity)
}

function renderPagination(page, productsQuantity) {
    const pagesQuantity = Math.ceil(productsQuantity / limit)
    const btnsContainer = document.getElementById('pages-btns')

    for (let i = 1; i <= pagesQuantity; i++) {
        const button = document.createElement("button")
        button.classList.add("page-btn")

        if (page === i) {
            button.classList.add('selected')
        }

        button.textContent = i
        button.addEventListener("click", () => {
            window.location.href = `?page=${i}`
        })

        btnsContainer.appendChild(button)
    }
}

function renderCards(products) {
    const cardsGrid = document.getElementById("cards-grid")
    for (let product of products) {
        const card = document.createElement("div")
        card.classList.add("card")
        card.innerHTML = ` 
            <div class="actions">
                <div class="rating-container">
                    <span>${product.rating}</span>
                    <img src="assets/star.png" />
                </div>

                <div class="btns-container">
                    <button class="delete-btn">
                        <img src="assets/delete_svgrepo.com.png" />
                    </button>
                    <button class="edit-btn">
                        <img src="assets/edit_vector.png">
                    </button>
                </div>
            </div>

            <img src="assets/shirt_img.jpg"/>

            <div class="text-content">
                <h4>${product.name}</h4>
                <h5>${product.category}</h5>
                <p>
                    ${product.description}
                </p>
                <h3>${
                    new Intl.NumberFormat('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                        minimumFractionDigits: 2,
                    }).format(product.price)
                }</h3>
            </div>
        `

        cardsGrid.appendChild(card)

        const deleteBtn = card.querySelector('.delete-btn')
        const editBtn = card.querySelector('.edit-btn')

        editBtn.addEventListener('click', () => {
            window.location.href = `/html/form.html?id=${product.id}`
        })

        deleteBtn.addEventListener('click', () => {
            fetch(`http://localhost:3000/products/${product.id}`, {
                method: 'DELETE'
            }).then(res => {
                if (!res.ok) {
                    throw new Error('Erro ao deletar produto')
                }

                alert('Produto deletado com sucesso')
                window.location.reload()
            })
        })
    }
}

const urlParams = new URLSearchParams(window.location.search)
const page = urlParams.get("page")

fecthProducts(page)

const addButton = document.getElementById('add-btn')

addButton.addEventListener('click', e => {
    e.preventDefault()
    window.location.href = `/html/form.html`
})
