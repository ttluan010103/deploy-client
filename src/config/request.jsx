import axios from 'axios'

const request = axios.create({
    baseURL: 'https://deploy-server-three.vercel.app',
   
})

export const requestInit = async () => {
    const res = await request.get('/api/init')
    return res.data
}