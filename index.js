const express = require('express')
const app = express()

const port = 4000

app.get('/' , (req ,res) => {
    res.send('Hello my name is Dhruva Maheshwari and i am punjab')
})

app.listen(port , () => console.log(`server is listen on port ${port}`))
