// CONVERTER
// принцип KISS

const somInput = document.querySelector('#som')
const usdInput = document.querySelector('#usd')
const eurInput = document.querySelector('#eur')

const converter = (element, targetElement) => {
    element.oninput = () => {
        const request = new XMLHttpRequest()
        request.open('GET', './data/converter.json')
        request.setRequestHeader('content-type', 'application/json')
        request.send()

        request.onload = () => {
            const data = JSON.parse(request.response)

            targetElement.forEach(target => {

            if (element.id === 'som') {
                target.value = (element.value / data[target.id]).toFixed(2)
            } else if (element.id === 'som') {
                target.value = (element.value *  data[element.id]).toFixed(2)
            } else {
                target.value = (element.value * data[element.id] / data[target.id]).toFixed(2)
            }

            if (element.value === '') {
                targetElement.forEach(target => target.value = '')
            }
            })
        }
    }
}
converter(somInput, [usdInput, eurInput])
converter(usdInput, [somInput, eurInput])
converter(eurInput, [somInput, usdInput])

// принцип DRY

// somInput.oninput = () => {
//     const request = new XMLHttpRequest()
//     request.open('GET', 'data/converter.json')
//     request.setRequestHeader('content-type', 'application/json')
//     request.send()
//
//     request.onload = () => {
//         const data = JSON.parse(request.response)
//
//         usdInput.value = (somInput.value / data.usd).toFixed(2)
//     }
// }

// usdInput.oninput = () => {
//     const request = new XMLHttpRequest()
//     request.open('GET', 'data/converter.json')
//     request.setRequestHeader('content-type', 'application/json')
//     request.send()
//
//     request.onload = () => {
//         const data = JSON.parse(request.response)
//
//         somInput.value = (usdInput.value * data.usd).toFixed(2)
//
//     }
// }
//
//     const eurInput = document.querySelector('#eur')
//
//     eurInput.oninput = () => {
//     const request = new XMLHttpRequest()
//     request.open('GET', 'data/converter.json')
//     request.setRequestHeader('content-type', 'application/json')
//     request.send()
//
//     request.onload = () => {
//         const data = JSON.parse(request.response)
//
//         somInput.value = (eurInput.value * data.eur).toFixed(2)
//
//     }
// }