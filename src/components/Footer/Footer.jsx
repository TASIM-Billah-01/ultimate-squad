import Image from '../../assets/images/logo-footer.png'
const Footer = () => {
    return (
        <div className="pt-20 mt-6  relative">


            <section className="bg-[#06091A] text-white pt-4 pl-4 pr-4">
                <div className=' p-6 flex justify-center xl:w-[1000px]' >
                <div class="bg-[linear-gradient(to_right,rgba(254,159,48,1)_0%,rgba(224,92,81,1)_100%)] text-center p-8 absolute top-0 w-[250px] sm:w-[650px] space-y-1 rounded" >
                    <h2 className=' text-sm'>Subscribe to our Newsletter</h2>
                    <p className='text-xs '>Get the latest updates and news right in your inbox!</p>
                    <nav className='p-1 space-y-2 sm:space-y-0 '>
                    <input type="text" name="" id="" placeholder="enter your email" className="text-xs bg-white px-3 py-1 rounded " />
                    <button className="bg-blue-500 text-white font-semibold px-2 text-xs ml-2 py-1 rounded ">Subscribe</button>

                    </nav>

                </div>
                </div>                
                <figure className='mb-4 p-2'>
                    <img src={Image} className='w-12 mx-auto' alt="" />
                </figure>
                <article className="flex flex-col sm:flex-row justify-between px-4 sm:items-center">
                    <nav className="max-w-xs text-sm space-y-1 mb-4 sm:mb-0">
                        <h2 className="text-base text-[#FFFFFF]">About Us</h2>
                        <p className="text-[#FFFFFF]/60"> We are a passionate team dedicated to providing the best services to our customers.</p>
                    </nav>
                    <nav className="text-sm space-y-1 mb-4 sm:mb-0">
                        <h2 className="text-base text-[#FFFFFF]"> Quick Links</h2>
                        <ul className="text-[#FFFFFF]/60 space-y-1">
                            <li><a href="">Home</a></li>
                            <li><a href="">Services</a></li>
                            <li><a href="">About</a></li>
                            <li><a href="">Contact</a></li>
                        </ul>

                    </nav>
                    <nav className="space-y-2 text-sm mb-4 sm:mb-0">
                        <h2 className="text-[#FFFFFF]">Subscribe</h2>
                        <p className="text-[#FFFFFF]/60 max-w-xs">
                            Subscribe to our newsletter for the latest updates.
                        </p>
                        <form action="" className="relative">
                            <input type="text" name="" id="" placeholder="enter your email" className="bg-white px-5 w-full py-2 rounded " />
                            <button className="bg-blue-500 text-white font-semibold px-3 py-1 rounded-sm absolute bottom-0 right-0 top-0  text-sm">Subscribe</button>
                        </form>
                        

                    </nav>
                </article>
                <div className=' py-3'>
                <div className='border-gray-500 border-opacity-25 border'></div>

                </div>
                <p className='text-sm text-[#FFFFFF]/60 font-light    pb-2 text-center'>@2024 Your Company All Rights Reserved.</p>
            </section>
   
        </div>
    );
};

export default Footer;



