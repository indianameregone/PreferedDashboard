
let url = "https://preferedbackend.onrender.com"

export default async function UseFetch() {
var result = null 
let url = "https://preferedbackend.onrender.com"
    //const[data,setData] = useState(null)
const fetchData = async()=>{
    const prom = await fetch(url)
    const data = await prom.json()
    return data
    
}
fetchData()
}
