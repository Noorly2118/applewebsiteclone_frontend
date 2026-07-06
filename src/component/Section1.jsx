import react from 'react'
import './style.css'
 import iphone17 from '../images/iphone17.jpg';
 import iphones17 from '../images/iphones17.jpg';
  import iphonee17 from '../images/iphonee17.jpg';




function Section1() {
    return (
        <>
        <section class="flex flex-col gap-[12px]">

            <div class="relative overflow-hidden h-[692px] text-[21px]">
                <div class="relative z-1 pt-[95px] text-center text-white">
                    <h2 class="m-0 lg:text-[56px] md:max-lg:text-[46px] max-md:text-[36px]">iPhone 17 Pro</h2>
                    <p class="text-[28px]">All Out Pro.</p>
                    <br />
                    <a class="bg-[#0071e3] rounded-[980px] text-[#fff] text-[17px] py-[11px] px-[21px]" href="">Learn
                        more</a>
                    <a class="rounded-[980px] text-[#06c] border border-solid border-[#06c] text-[17px] pt-[11px] pb-[11px] pr-[21px] pl-[21px] ml-[10px]"
                        href="">Buy</a>
                   
                </div>
                <img class="absolute object-cover top-0 h-[100%] hidden lg:block"
                    src={iphone17} alt="iPhone17"></img>
                
            </div>

            <div class="relative overflow-hidden h-[692px] text-[21px]">
                <div class="relative z-1 pt-[25px] text-center text-black">
                    <h2 class="m-0 text-[56px]">iPhone 17</h2>
                    <p class="mt-[6px] ml-auto mb-[26px] mr-auto text-[28px]">Built for Apple&nbsp;Inteligence.</p>
                    <a class="bg-[#0071e3] rounded-[980px] text-[#fff] text-[17px] pt-[11px] pb-[11px] pr-[21px] pl-[21px]"
                        href="">Learn more</a>
                    <a class="rounded-[980px] text-[#06c] border border-solid border-[#06c] text-[17px] pt-[11px] pb-[11px] pr-[21px] pl-[21px] ml-[10px]"
                        href="">Buy</a>
                </div>
                <img class="absolute top-0 w-[3000px] h-[100%] object-cover" src={iphonee17}
                    alt="iPhone 17"></img>
            </div>

            <div class="relative overflow-hidden h-[692px] text-[21px]">
                <div class="relative z-1 pt-[45px] text-center text-black">
                    <h2 class="m-0 text-[56px]">iphone 17</h2>
                    <p class="mt-[6px] ml-auto mb-[26px] mr-auto text-[28px]">All Out</p>
                    <a class="bg-[#0071e3] rounded-[980px] text-[#fff] text-[17px] pt-[11px] pb-[11px] pr-[21px] pl-[21px]"
                        href="">Learn more</a>
                    <a class="rounded-[980px] text-[#06c] border border-solid border-[#06c] text-[17px] pt-[11px] pb-[11px] pr-[21px] pl-[21px] ml-[10px]"
                        href="">Buy</a>
                   
                </div>
                <img class="absolute top-2 h-[100%] object-cover" src={iphones17} alt="Mac Book"></img>
            </div>

        </section>
       
        </>
    )}

export default Section1;