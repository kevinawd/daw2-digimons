interface Props{
    nombre:string
    imagen:string
    nivel :string
}


function Card(p :Props){
    const level= p.nivel.toLowerCase();

    const color = 
    level=== 'mega' ? 'green-600' : level=== 'ultimate' ? 'purple-600' : 
    level=== 'champion' ? 'blue-500' : level=== 'rookie' ? 'orange-400' :
    level=== 'in training' ? 'orange-300' : level=== 'fresh' ? 'pink-400' : 
    level=== 'armor' ? 'yellow-500' : 'gray-400';

    return(
        <>
            <div className={`border-4 rounded-lg p-4 text-center bg-white border-${color}`}>
                <h2>{p.nombre}</h2>
                <img src={p.imagen} alt={p.nombre} />
                <p>{p.nivel}</p>
            </div>
        </>
    )
}

export default Card
