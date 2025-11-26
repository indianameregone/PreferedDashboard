

import './style.css'
let url = "https://preferedbackend.onrender.com"

   

export default async function year(){   
    const res = await fetch(url)
    const data  = await res.json()
    

    return <div>
        <table>        
        {data.map((item, index) => (
            <tr>
                <td key={index}>{item[0]}</td>
                <td key={index}>{(new Date((item[2] - 25569) * 86400 * 1000)).toLocaleDateString()}</td>
            </tr>
            
            ))}        
        
          </table>
    </div>
}