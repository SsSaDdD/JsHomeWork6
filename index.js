const ticketPrice = 62

let bookedTickets = [
    { direction: "Odessa-Lviv", date: "24.07.2018", seat: 1 },
    { direction: "Odessa-Lviv", date: "24.07.2018", seat: 2 }
]

let tripsDB = {
    "Odessa-Lviv_24.07.2018": {
        totalSeats: 28,
        booked: [1, 2]
    },
    "Kyiv-Lviv_24.07.2018": {
        totalSeats: 28,
        booked: [10, 11, 22]
    },
    "Kharkiv-Odesa_24.07.2018": {
        totalSeats: 28,
        booked: [3, 4, 5, 6]
    }
}

let currentTripKey = "Odessa-Lviv_24.07.2018"
let selectedSeats = []

const searchForm = document.querySelector('#searchForm')
const directionSelect = document.querySelector('#direction')
const dateInput = document.querySelector('#date')

const seatGrid = document.querySelector('#seatGrid')
const totalPriceEl = document.querySelector('#totalPrice')
const bookButton = document.querySelector('#bookButton')
const ticketsTableBody = document.querySelector('#ticketsTable tbody')

function renderTicketsTable() {
    ticketsTableBody.innerHTML = ''
    for (const ticket of bookedTickets) {
        let row = document.createElement('tr')
        row.innerHTML = `
            <td>${ticket.direction}</td>
            <td>${ticket.date}</td>
            <td>${ticket.seat}</td>
        `
        ticketsTableBody.appendChild(row)
    }
}

function renderSeatGrid() {
    seatGrid.innerHTML = ''

    if (!tripsDB[currentTripKey]) {
        seatGrid.innerHTML = 'Рейс не найден'
        return
    }

    let tripData = tripsDB[currentTripKey]

    let seatRow1 = document.createElement('div')
    seatRow1.className = 'seat-row'

    let seatRow2 = document.createElement('div')
    seatRow2.className = 'seat-row'

    for (let i = 1; i <= tripData.totalSeats; i++) {
        let seatContainer = document.createElement('div')
        seatContainer.className = 'seat-container'

        let checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.id = 'seat-' + i
        checkbox.value = String(i)

        if (tripData.booked.includes(i)) {
            checkbox.disabled = true
        }
        if (selectedSeats.includes(i)) {
            checkbox.checked = true
        }

        let label = document.createElement('label')
        label.htmlFor = 'seat-' + i
        label.textContent = String(i)

        checkbox.onclick = function() {
            handleSeatSelect(i, checkbox.checked)
        }

        seatContainer.appendChild(checkbox)
        seatContainer.appendChild(label)

        if (i % 2 !== 0) {
            seatRow1.appendChild(seatContainer)
        } else {
            seatRow2.appendChild(seatContainer)
        }
    }

    seatGrid.appendChild(seatRow1)
    seatGrid.appendChild(seatRow2)
}

function updatePrice() {
    let price = selectedSeats.length * ticketPrice
    totalPriceEl.textContent = 'Total price: ' + price + '$'
}

function handleSeatSelect(seatNumber, isSelected) {
    if (isSelected) {
        selectedSeats.push(seatNumber)
    } else {
        selectedSeats = selectedSeats.filter(function(s) {
            return s !== seatNumber
        })
    }
    updatePrice()
}

searchForm.onsubmit = function(event) {
    event.preventDefault()
    let direction = directionSelect.value
    let date = dateInput.value
    currentTripKey = direction + '_' + date

    selectedSeats = []
    renderSeatGrid()
    updatePrice()
}

bookButton.onclick = function() {
    if (selectedSeats.length === 0) {
        alert('Оберіть місце')
        return
    }

    let parts = currentTripKey.split('_')
    let direction = parts[0]
    let date = parts[1]

    for (const seat of selectedSeats) {
        bookedTickets.push({
            direction: direction,
            date: date,
            seat: seat
        })
        tripsDB[currentTripKey].booked.push(seat)
    }

    alert('Успішно!')
    selectedSeats = []
    renderTicketsTable()
    renderSeatGrid()
    updatePrice()
}

renderTicketsTable()
renderSeatGrid()