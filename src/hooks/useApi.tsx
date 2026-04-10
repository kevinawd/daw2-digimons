import {useState, useEffect} from 'react'
import type { Digimon } from '../types'//Importo la logica que vendra de la api

const useApi = () => {

    const [digimons, setDigimons] = useState<Digimon[]>([]) //Empiezo con la lista vacia, Mesa L

    const traerDigimons = async () => {
        try{
            //Visitamos la Api, Mando al Repartidor
            const respuesta = await fetch('https://digimon-api.vercel.app/api/digimon')

            //Traigo los datos y los pongo en formato json
            const datos = await respuesta.json()

            //Empiezo mi Mapeo  
            const listadoReal = datos.map((p:any, index:number)=> ({
                // id: p.id,
                id:index+1,
                nombre: p.name,
                imagen: p.img,
                nivel: p.level
            }))

            setDigimons(listadoReal)
        }
        catch (error) {
            console.error(error)
        }
    }

    //Mi disparador, solo es una vez
    useEffect(()=>{
        traerDigimons()
    }, [])


    return { 
        digimons 
    }
}

export default useApi