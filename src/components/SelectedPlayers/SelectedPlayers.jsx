import { MdDelete } from "react-icons/md";


const SelectedPlayers = ({item, handleRemove}) => {
  const { name, image, role, playerId } = item;
    
    return (
      <div className="">
      <div className="flex justify-between items-center bg-slate-300 sm:p-4 p-2">
      <article className="flex gap-4 items-center">
        <img src={image} className="sm:w-16 sm:h-16 h-9 w-9 rounded-full" alt="" />
        <nav className="text-gray-800 ">
          <h2 className="text-black font-bold text-sm sm:text-base">{name}</h2>
          <p className="text-xs sm:text-base">{role}</p>
        </nav>
      </article>
      <h2 onClick={() => {  
         handleRemove(playerId)
      }}>
        <MdDelete className="w-5 h-5 sm:w-6 sm:h-6" />
      </h2>
      

    </div>
    
    </div>
    );
};

export default SelectedPlayers;