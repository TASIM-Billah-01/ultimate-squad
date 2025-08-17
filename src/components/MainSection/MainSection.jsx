import { useEffect, useState } from "react";
import ContentCenter from "../ContentCenter/ContentCenter";
import SelectedPlayers from "../SelectedPlayers/SelectedPlayers";

const MainSection = ({ selectPlayers, setSelectPlayers,handlePlayers}) => {

    const [data, setData] = useState([]);
    useEffect( () => {
        fetch('/players.json')
        .then(res => res.json())
        .then(data => setData(data))
    }, [])

    const [status, setStatus] = useState('available')
    const [selectPlayerId, setSelectPlayerId] = useState(0);
    const handleRemove = id => {
        setSelectPlayers(selectPlayers.filter(item => item.playerId !== id))    
    }


    

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-0 py-1 ">
            <section className="flex flex-col sm:flex-row  justify-between items-center ">
                <h2 className="sm:text-left text-center font-bold text-lg px-4">
                    {
                        status === 'available' ? "Available Players : " : `Selected Players : (${selectPlayers.length} / 4)`
                    }
                </h2>
                <section className="flex justify-between items-center px-4 my-2">
                    
                    <nav>
                        <button
                        onClick={() => {
                        setStatus('available')}}
                        className={` ${status === 'available' ? "bg-red-500 text-white" : 'bg-white'} border px-3 py-1 shadow-2xl`}>
                        available
                        </button>
                        <button
                        onClick={() => {
                        setStatus('selected')}}
                        className={` ${status === 'selected' ? "bg-red-500 text-white" : 'bg-white'} border px-3 py-1 shadow-2xl sm:ml-0 ml-2`}>
                        selected
                        </button>
                    </nav>
                </section>
           </section>

           <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto sm:px-4 py-2 mt-4">
            {
                status === "available" ? (
                    data.map(item => <ContentCenter selectPlayerId = {selectPlayerId} setSelectPlayerId= {setSelectPlayerId} handlePlayers = {handlePlayers} item = {item}></ContentCenter>)     
                ) : (selectPlayers.length === 0) ? <h2 className="text-gray-500 text-lg text-center">No players selected</h2>
                :
                (
                <div className="grid grid-cols-1 space-y-2 w-full sm:px-4  col-span-full">
                    {
                    selectPlayers.map(item => (
                    <SelectedPlayers  handleRemove = { handleRemove } key={item.playerId} item={item} />
                ))
                }
                </div>
                ) 
            }
           </section>


           
        </div>
    );
};

export default MainSection;