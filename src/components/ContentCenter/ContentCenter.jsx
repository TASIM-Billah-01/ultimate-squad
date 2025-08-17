import { FaRegUser } from "react-icons/fa";
import { CiFlag1 } from "react-icons/ci";
import { PiCurrencyDollarLight } from "react-icons/pi";

const ContentCenter = ({item,handlePlayers, setSelectPlayerId, selectPlayerId}) => {
    const {playerId,name,country,image,role,battingType,bowlingType,biddingPrice,rating} = item;
        const isSelected = selectPlayerId === playerId;
    return (
        <div>
            <section className="bg-white shadow-xl">
                <img src={image} className="h-[350px] w-full " alt="" />
                <article className="p-4 space-y-1">
                    <menu className="flex gap-2 items-center">
                        <nav className="text-base"> 
                            <FaRegUser />
                        </nav>
                        <h2 className="text-lg font-semibold text-[#131313]">{name}</h2>
                    </menu>
                    <menu className="flex justify-between items-center">
                        <nav className="flex gap-2 items-center">
                            <nav className="text-gray-600">
                                <CiFlag1 />
                            </nav>
                            <h2 className=" text-gray-500 font-normol">{country}</h2>
                        </nav>
                    </menu>
                    <div className="flex justify-between items-center">
                        {
                        role === 'Bowler' ? bowlingType : battingType
                        }
                        <h2 className="bg-[#131313]/5 text-[#131313] font-light px-3 py-1 rounded shadow-sm">{role}</h2>
                    </div>
                    <nav className="flex justify-between my-1 ">
                        <h2 className="text-base font-semibold flex items-center">
                            <span className="text-[#131313]">Price :</span>
                            <span className="text-gray-500 ml-1">
                                <PiCurrencyDollarLight />
                            </span>
                            <span className="text-gray-500">{biddingPrice}</span>
                        </h2>
                        <button onClick={() => {
                            handlePlayers(biddingPrice, item);
                            setSelectPlayerId(playerId)
                        }} className={`${isSelected ? "bg-[#E7FE29]" : "bg-[#131313]/5"} px-3 py-1 rounded`}>
                            Choose Player
                        </button>
                    </nav>
                </article>
            </section>
        </div>
    );
};

export default ContentCenter;