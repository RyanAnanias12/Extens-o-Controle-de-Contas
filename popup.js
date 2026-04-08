function getContas() {
    return JSON.parse(localStorage.getItem("contas")) || []
}

function salvarContas(contas) {
    localStorage.setItem("contas", JSON.stringify(contas))
}

function mesAtual() {
    return new Date().getMonth() + 1
}

function anoAtual() {
    return new Date().getFullYear()
}

// ---------------- ADD ----------------
function addConta() {
    const nome = document.getElementById("nome").value
    const valor = parseFloat(document.getElementById("valor").value)
    const mes = parseInt(document.getElementById("mes").value)

    if (!nome || !valor) return alert("Preencha tudo!")

    const contas = getContas()

    contas.push({
        id: Date.now(),
        nome,
        valor,
        mes,
        ano: anoAtual(),
        pago: false
    })

    salvarContas(contas)

    document.getElementById("nome").value = ""
    document.getElementById("valor").value = ""

    carregar()
}

// ---------------- PAGAR ----------------
function pagar(id) {
    let contas = getContas()

    contas = contas.map(c =>
        c.id === id ? { ...c, pago: true } : c
    )

    salvarContas(contas)
    carregar()
}

// ---------------- DELETE ----------------
function deletar(id) {
    let contas = getContas()

    contas = contas.filter(c => c.id !== id)

    salvarContas(contas)
    carregar()
}

// ---------------- FILTROS ----------------
function getPendentes() {
    return getContas().filter(c =>
        !c.pago && c.mes === mesAtual()
    )
}

function getHistorico() {
    return getContas().filter(c => c.pago)
}

// ---------------- RENDER ----------------
function renderPendentes() {
    const contas = getPendentes()

    let html = ""
    let total = 0

    contas.forEach(c => {
        total += c.valor

        html += `
        <div class="card">
            <div>
                <strong>${c.nome}</strong><br>
                R$ ${c.valor.toFixed(2)}
            </div>
            <div>
                <button class="pagar-btn" data-id="${c.id}">✔</button>
                <button class="delete-btn" data-id="${c.id}">🗑</button>
            </div>
        </div>
        `
    })

    document.getElementById("pendentes").innerHTML = html
    document.getElementById("total").innerText =
        `💰 Total pendente: R$ ${total.toFixed(2)}`
}

function renderHistorico() {
    const contas = getHistorico()

    let html = ""

    contas.forEach(c => {
        html += `
        <div class="card pago">
            <div>
                <strong>${c.nome}</strong><br>
                Mês ${c.mes} - R$ ${c.valor.toFixed(2)}
            </div>
            <div>
                <button class="delete-btn" data-id="${c.id}">🗑</button>
            </div>
        </div>
        `
    })

    document.getElementById("historico").innerHTML = html
}

// ---------------- CARREGAR ----------------
function carregar() {
    renderPendentes()
    renderHistorico()
}

// ---------------- EVENTOS ----------------
document.getElementById("add").addEventListener("click", addConta)

document.addEventListener("click", (e) => {
    const id = Number(e.target.dataset.id)

    if (e.target.classList.contains("pagar-btn")) {
        pagar(id)
    }

    if (e.target.classList.contains("delete-btn")) {
        deletar(id)
    }
})

carregar()