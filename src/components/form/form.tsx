interface Props{
    onBusqueda: (valor:string) => void
    nivel:string[]
    onFilter : (niv:string) =>void
}

function Form(p:Props){
  return (
    <div className="flex max-w-6xl w-full justify-between my-6 md:flex-row flex-col items-center gap-5">
        <input 
        className="bg-white p-2 rounded-lg w-full max-w-sm"
        type="text"
        placeholder="Buscar..."
        onChange={(e) => p.onBusqueda(e.target.value)} />
        <div className="flex items-center gap-5">
            <select
            className="bg-white p-2 rounded-lg"
            onChange={(e) => p.onFilter(e.target.value)}>
            <option value="">Todos los niveles</option>
            {p.nivel.map((niv) => <option key={niv} value={niv}>{niv}</option>)}
            </select>
            <button className="bg-blue-800 rounded-lg hover:bg-blue-900 text-white py-2 px-4">Buscar</button>
        </div>
    </div>
  )
}

export default Form
