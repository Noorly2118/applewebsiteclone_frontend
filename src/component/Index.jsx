import react from 'react';
import { Link } from "react-router-dom";

import './style.css';

function index() {
  return (
    <>
<header>
      <nav className="w-full h-[48px] fixed z-2 select-none bg-white/80" >
        <ul className="flex gap-[35px] justify-between max-w-[1024px] mx-auto">
          <li className="mt-[11px] pl-[20px] flex-grow-1">
           <a href="/"> <i className="fa-brands fa-apple"></i></a>
          </li>
          <li>
            <ul className="flex mt-[16px] text-[12px] gap-[35px] justify-between max-w-[1024px] mx-auto hidden lg:flex">
              <a href="/videos">Video</a>
              <a href='/store'> Store</a>
              <a href='/Mac'> Mac</a>
              <a href='/ipad'> iPad</a>
              <a href=''>iPhone </a>
              <a href=''>Watch </a>
              <a href=''>Vision </a>
              <a href=''>AirPods </a>
              <a href=''> TV & Home</a>
              <a href=''> Entertainment</a>
              <a href=''> Accessories</a>
              <a href=''> Support</a>
{/* <li> href=''
  <Link to="/videos">Video</Link>
</li> */}

            </ul>
          </li>
          <li className="text-[14px] mt-[16px]">
            <i className="fa-solid fa-magnifying-glass"></i>
          </li>
          <li className="mt-[5px]">
            <span>
              <svg height="44" viewBox="0 0 14 44" width="14" xmlns="http://www.w3.org/2000/svg">
                <path d="m11.3535 16.0283h-1.0205a3.4229 3.4229 0 0 0 -3.333-2.9648 3.4229 3.4229 0 0 0 -3.333 2.9648h-1.02a2.1184 2.1184 0 0 0 -2.117 2.1162v7.7155a2.1186 2.1186 0 0 0 2.1162 2.1167h8.707a2.1186 2.1186 0 0 0 2.1168-2.1167v-7.7155a2.1184 2.1184 0 0 0 -2.1165-2.1162zm-4.3535-1.8652a2.3169 2.3169 0 0 1 2.2222 1.8652h-4.4444a2.3169 2.3169 0 0 1 2.2222-1.8652zm5.37 11.6969a1.0182 1.0182 0 0 1 -1.0166 1.0171h-8.7069a1.0182 1.0182 0 0 1 -1.0165-1.0171v-7.7155a1.0178 1.0178 0 0 1 1.0166-1.0166h8.707a1.0178 1.0178 0 0 1 1.0164 1.0166z" />
              </svg>
            </span>
          </li>
          <li className="mt-[15px] mr-5 hidden max-lg:block">
            <svg width="18" height="18" viewBox="0 0 18 18">
              <polyline
                id="globalnav-menutrigger-bread-bottom"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="2 12, 16 12"
                className="globalnav-menutrigger-bread globalnav-menutrigger-bread-bottom"
              >
                <animate
                  id="globalnav-anim-menutrigger-bread-bottom-open"
                  attributeName="points"
                  keyTimes="0;0.5;1"
                  dur="0.24s"
                  begin="indefinite"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.42, 0, 1, 1;0, 0, 0.58, 1"
                  values=" 2 12, 16 12; 2 9, 16 9; 3.5 15, 15 3.5"
                />
                <animate
                  id="globalnav-anim-menutrigger-bread-bottom-close"
                  attributeName="points"
                  keyTimes="0;0.5;1"
                  dur="0.24s"
                  begin="indefinite"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.42, 0, 1, 1;0, 0, 0.58, 1"
                  values=" 3.5 15, 15 3.5; 2 9, 16 9; 2 12, 16 12"
                />
              </polyline>
              <polyline
                id="globalnav-menutrigger-bread-top"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="2 5, 16 5"
                className="globalnav-menutrigger-bread globalnav-menutrigger-bread-top"
              >
                <animate
                  id="globalnav-anim-menutrigger-bread-top-open"
                  attributeName="points"
                  keyTimes="0;0.5;1"
                  dur="0.24s"
                  begin="indefinite"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.42, 0, 1, 1;0, 0, 0.58, 1"
                  values=" 2 5, 16 5; 2 9, 16 9; 3.5 3.5, 15 15"
                />
                <animate
                  id="globalnav-anim-menutrigger-bread-top-close"
                  attributeName="points"
                  keyTimes="0;0.5;1"
                  dur="0.24s"
                  begin="indefinite"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.42, 0, 1, 1;0, 0, 0.58, 1"
                  values=" 3.5 3.5, 15 15; 2 9, 16 9; 2 5, 16 5"
                />
              </polyline>
            </svg>
          </li>
        </ul>
      </nav>
    </header>
    

    
    </>
  )
}

export default index;