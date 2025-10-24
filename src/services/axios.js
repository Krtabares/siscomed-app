import axios from 'axios'

const instance = axios.create({
  baseURL: 'http://localhost:3000', // cambia según tu backend
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  }
})

export default instance
