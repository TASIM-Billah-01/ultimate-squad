import Image from '../../assets/images/logo.png'
import bgCover from '../../assets/images/bg-shadow.png'
import banner from '../../assets/images/banner-main.png'
import Dollar from '../../assets/images/dollar 1.png'
import { FaBarsProgress } from "react-icons/fa6";
import MainSection from '../MainSection/MainSection';

const HeaderBar = ({userBalance, handleCredit,  selectPlayers, setSelectPlayers,handlePlayers}) => {
    return (
        
        <div>
            {/* FOR LAPTOP DESKTOP AND TABLET */}
            <section className='sm:block hidden'>
                <section className="max-w-6xl mx-auto px-4 py-1 flex justify-between items-center">
                    <img src={Image} alt="" className='w-12 h-12 '/>
                    <nav className='flex gap-4 justify-center items-center'>
                        <ul className='flex gap-5 text-[#131313]/70 text-sm'>
                            <li><a href="">Home</a></li>
                            <li><a href="">Fixture</a></li>
                            <li><a href="">Teams</a></li>
                            <li><a href="">Schedules</a></li>    
                        </ul>
                        <button className='text-xs flex gap-1 items-center justify-center px-2 py-2 font-medium bg-[#FFFFFF] border border-[#131313]/10 rounded shadow-md'>
                        <span className='text-sm'> {userBalance} Coin</span>
                        <img src={Dollar} alt="" className='w-4 h-4' />
                        </button>
                    </nav>
                </section>
            </section>

            {/* MOBILE VERSION */}
            <header className="sm:hidden">
                <nav className="flex justify-between px-4 items-center py-1">
                    <img src={Image} alt="Logo" className="w-10 h-10" />
                    <div className="flex gap-4 items-center">
                        <div className="font-medium bg-white border border-[#131313]/10 rounded shadow-md text-center flex items-center justify-center gap-1 px-2 py-1">
                        <button className="text-xs flex gap-1 items-center">
                            <span className="text-sm">{userBalance}</span>
                            <span>Coin</span>
                        </button>
                        <img src={Dollar} alt="Dollar coin" className="w-4 h-4" />
                        </div>
                        <div className="text-lg text-yellow-900">
                            <ul>
                                <li>
                                    <input type="checkbox" id="Menubar" className="hidden peer" />
                                    <label htmlFor="Menubar" className="cursor-pointer">
                                        <FaBarsProgress />
                                    </label>
                                    <ul className="absolute px-2 left-0 w-full bg-white p-2 space-y-0.5 text-base shadow-2xl mt-1 font-light hidden peer-checked:block">
                                        <div className="border my-2 border-gray-400 border-opacity-25 w-full"></div>
                                        <li><a href="#">Home</a></li>
                                        <li><a href="#">Fixture</a></li>
                                        <li><a href="#">Teams</a></li>
                                        <li><a href="#">Schedules</a></li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </header>


            {/* CLAIM FREE CREDIT */}
            <section className='max-w-6xl mx-auto px-4 relative py-2'>
                <figure>
                    <img src={bgCover} alt="" className='rounded-sm h-52 sm:h-auto' />    
                </figure>

                <article>
                    <menu className='absolute inset-0 flex justify-center items-center'>
                        <nav>
                            <img src={banner} alt="" className='w-[80px] sm:w-[150px] mx-auto mb-2'/>
                            <nav className='sm:text-base text-sm text-center sm:p-0 p-4 space-y-1'>
                                <h2 className='text-yellow-500'>Assemble Your Ultimate Dream 11 Cricket Team</h2>
                                <p className='text-yellow-400'>Beyond Boundaries Beyond Limits</p>
                                <button className="mt-2 text-gray-500 bg-[#E7FE29] sm:text-base text-sm px-3 py-1 rounded" onClick={() => {
                                    alert("🎉 You have claimed free credit!");
                                    handleCredit();
                                }}>Claim Free Credit</button>
                            </nav>
                        </nav>
                    </menu>
                </article>
            </section>
            <MainSection handlePlayers = {handlePlayers} selectPlayers={selectPlayers} setSelectPlayers = {setSelectPlayers}></MainSection>
        </div>
    );
};

export default HeaderBar;