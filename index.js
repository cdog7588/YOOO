

import OpenAI from 'openai'
let button = document.getElementById('button')
let count = document.getElementById('count')
let colorButton = document.getElementById('color-button')
let colorPicker = document.getElementById('favcolor')
let bday = document.getElementById('birthday')
let bdayForm = document.getElementById('bday-form')
let result = document.getElementById('result')
let num = 0;
console.log(colorPicker.value)

colorButton.addEventListener('click', function() {
    document.body.style.background = colorPicker.value
})

button.addEventListener("click", 

function() {                                                        

num ++
count.innerHTML = num

}
)



bdayForm.addEventListener('submit', async function(e) {
    e.preventDefault()
    console.log(bday.value)
    const openai = new OpenAI({
    dangerouslyAllowBrowser: true,
    apiKey: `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`
})
    
    const messages = [
    {
        role: 'system',
        content: 'You are a helpful general knowledge expert. You will be given a date, please inform the user on the most significant historical event you can find on said date '
    },
    {
        role: 'user',
        content: `${bday.value}`
    }
]

const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: messages
})
result.innerHTML = response.choices[0].message.content
    
})

