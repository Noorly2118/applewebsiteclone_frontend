import react from 'react'
import './style.css'
import airpodspro from '../images/airpodspro.jpg';
import watchse11 from '../images/watchse11.jpg';
import watchse3 from '../images/watchse3.jpg';
import watchultra3 from '../images/watchultra3.jpg';
import promo from '../images/promo.jpg';
import tradein from '../images/tradein.jpg';


function Section2() {
    return(
        <>
        
        <section class="grid lg:grid-cols-[auto_auto] gap-[10px] m-[10px]">

            <div class="relative">
                <div class="absolute text-black text-center w-[100%]">
                    <h3 class="text-[40px] mt-[53px]">iPad Pro</h3>
                    <p class="mb-[30px]">Unbelievably thin. Incredibly Powerful</p>
                    <a class="bg-[#0071e3] rounded-[980px] text-[#fff] text-[17px] pt-[11px] pb-[11px] pr-[21px] pl-[21px] a1"
                        href="" >Learn More</a>
                    <a class="rounded-[980px] text-[#06c] border border-solid border-[#06c] text-[17px] pt-[11px] pb-[11px] pr-[21px] pl-[21px] ml-[10px] a2"
                        href="" >Buy</a>
                    <p class="pt-[320px]"><span
                            class="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500">Built
                            for Apple Intelligence.</span></p>
                </div>
                <img class="h-[580px]" src={airpodspro} alt="iPad Pro" />
            </div>

            <div class="relative">
                <div class="absolute text-black text-center w-[100%]">
                    <h3 class="text-[40px] mt-[53px]">MacBook Pro</h3>
                    <p class="mb-[30px]">A work of smart.</p>
                    <a href="" class="bg-[#0071e3] rounded-[980px] text-[#fff] text-[17px] py-[11px] px-[21px]">Learn More</a>
                    <a href="" class="a2 rounded-[980px] text-[#06c] border border-solid border-[#06c] text-[17px] pt-[11px] pb-[11px] pr-[21px] pl-[21px] ml-[10px] a2"
                      >Buy</a>
                           </div>
                <img class="h-[580px]" src={watchse11} alt="Macboob Pro"/>
            </div>

            <div class="relative">
                <div class="absolute text-black text-center w-[100%]">
                    {/* <!-- <img class="mt-[60px]" src="src/Images/Grid Images/watch-logo.png" alt="" id="icon"> -->
                    */}<h3 class="text-[40px] mt-[53px]">MacBook Air</h3>
                    <p class="mb-[30px]">Sky blue color. <br />Sky high performance with M4</p>
                    <a href="" class="bg-[#0071e3] rounded-[980px] text-[#fff] text-[17px] py-[11px] px-[21px]">Learn More</a>
                    <a href="" class="a2 rounded-[980px] text-[#06c] border border-solid border-[#06c] text-[17px] pt-[11px] pb-[11px] pr-[21px] pl-[21px] ml-[10px] a2"
                      >Buy</a>
                </div>
                <img class="h-[580px]" src={watchse3} alt="Macbook Air"/>
            </div>

            <div class="relative">
                <div class="absolute text-white text-center w-[100%]">
                    <h3 class="text-[40px] mt-[53px]">MacBook does that</h3>
                    <p class="mb-[30px]">See how easy it is to switch to Mac.</p>
                    <a href="" class="bg-[#0071e3] rounded-[980px] text-[#fff] text-[17px] py-[11px] px-[21px]">Learn More</a>
                </div>
                <img class="h-[580px]" src={watchultra3} alt="Mac"/>
            </div>

            <div class="relative">
                <div class="absolute text-black text-center w-[100%]">
                    <h3 class="text-[40px] mt-[53px]">Trade In</h3>
                    <p class="mb-[30px]">Get $170–$630 in credit when you <br /> trade in iPhone 12 or higher.</p>
                    <a href="" class="bg-[#0071e3] rounded-[980px] text-[#fff] text-[17px] py-[11px] px-[21px]">Get your estimate</a>
                </div>
                <img class="h-[580px]" src={promo} alt="Trade In"/>
            </div>

            <div class="relative">
                <div class="absolute text-black text-center w-[100%]">
                    <h3 class="text-[40px] mt-[53px]">Card</h3>
                    <p class="mb-[30px]">Get up to 3% Daily Cash back <br/> with every purchase.</p>
                    <a href="" class="bg-[#0071e3] rounded-[980px] text-[#fff] text-[17px] py-[11px] px-[21px]">Learn More</a>
                    <a href="" class="rounded-[980px] text-[#06c] border border-solid border-[#06c] text-[17px] pt-[11px] pb-[11px] pr-[21px] pl-[21px] ml-[10px]">Apply now</a>
                </div>
                <img class="h-[580px]" src={tradein} alt="Apple Card" />
            </div>

        </section>

        </>
    )
}
export default Section2;