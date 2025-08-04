const urlParams = new URLSearchParams(window.location.search)
const form = document.getElementById("main-form")

const nameInput = document.getElementById("name")
const priceInput = document.getElementById("price")
const imageUrlInput = document.getElementById("image-url")
const categoryInput = document.getElementById("category")
const descriptionInput = document.getElementById("description")
const reviewInput = document.getElementById("review")
const stockCheckbox = document.getElementById("stock")

if (urlParams.size > 0) {
    const submitBtn = document.getElementById('submit-btn')
    const h1Title = document.getElementById('main-title')
    fetch(`http://localhost:3000/products/${urlParams.get("id")}`).then(res => res.json()).then((res) => {
        nameInput.value = res.name
        priceInput.value = res.price
        imageUrlInput.value = res.image
        categoryInput.value = res.category
        descriptionInput.value = res.description
        reviewInput.value = res.rating
        stockCheckbox.checked = res.inStock
    })
    submitBtn.textContent = 'Editar peça'
    h1Title.textContent = 'Editar peça do estoque'
}

form.addEventListener('submit', async(e) => {
    e.preventDefault()
    const name = nameInput.value.trim()
    const price = parseFloat(priceInput.value)
    const image = imageUrlInput.value.trim()
    const category = categoryInput.value.trim()
    const description = descriptionInput.value.trim()
    const rating = parseFloat(reviewInput.value)
    const inStock = stockCheckbox.checked

    if (!name || isNaN(price) || !image || !category || !description || isNaN(rating)) {
        alert("Insira valores válidos no campo!")
        return
    }

    const dataObj = {
        name,
        price,
        image,
        category,
        description,
        inStock,
        rating
    }

    if (urlParams.size > 0) {
        const id = urlParams.get("id")
        const body = JSON.stringify(dataObj)

        fetch(`http://localhost:3000/products/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body
        }).then(res => {
            if (!res.ok) {
                throw new Error("Erro ao editar produto")
            }
            alert("Produto editado com sucesso")
            window.location.href = `/html/form.html?id=${id}`
        })
    }
    else {
        const productsRes = await fetch("http://localhost:3000/products");
        const products = await productsRes.json();
        const newId = products.length > 0
            ? Math.max(...products.map(p => p.id || 0)) + 1
            : 1;

        const dataBody = {
            ...dataObj,
            id: newId,
        }
        const body = JSON.stringify(dataBody)
        
        fetch("http://localhost:3000/products", {
            method: "POST",            
            headers: {
                "Content-Type": "application/json",
            },
            body
        }).then(res => {
            if (!res.ok) {
                throw new Error("Erro ao criar produto")
            }
            alert("Produto criado com sucesso")
            window.location.href = `/html/form.html?id=${newId}`
        })
    }
})
