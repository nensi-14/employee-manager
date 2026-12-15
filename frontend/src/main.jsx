import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
 
    <App />

    //we weregetting 2 api calss bcz StrictMode was enabled as it is a special development tool
    //it helps detext poteintail problems in our code as it might be performing extra effect cycles
    // we should enable it as it helps reveal these issues earlier
)
