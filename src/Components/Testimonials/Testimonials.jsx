import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from './../../assets/next-icon.png'
import back_icon from './../../assets/back-icon.png'
import user_1 from './../../assets/user-1.png'
import user_2 from './../../assets/user-2.png'
import user_3 from './../../assets/user-3.png'
import user_4 from './../../assets/user-4.png'
import { Link, Element } from 'react-scroll';


const Testimonials = () => {
  
  const slider = useRef();
  let tx = 0;
  const sildeForward = ()=>{
    if(tx<50 ){
      tx+=25;
    }
    slider.current.style.transform = `translateX(-${tx}%)`;
    console.log(tx);
      }
  
  
  const slideBackward = ()=>{
      if(tx>0 ){
      tx-=25;
    }
    slider.current.style.transform = `translateX(-${tx}%)`;
        console.log(tx);

      }
  
  return (
    <div className='testimonials' >

        <img src={next_icon} alt="" className='next-btn' onClick={sildeForward}/>
        <img src={back_icon} alt="" className='back-btn' onClick={slideBackward}/>

        <div className="slider">
            <ul ref={slider}>
              <li>
                <div className="slide">
                  <div className="user-info">
                    <img src={user_1} alt="" />
                    <div>
                      <h3>Sarah Salama 1</h3>
                      <span>Alexandria, Egypt</span>
                    </div>
                  </div>
                  <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatem,
                     totam saepe vitae hic nisi fugit omnis tempora eveniet aut placeat fuga atque beatae nostrum, 
                    possimus cumque ea perferendis quae. Sunt!
                  </p>
                </div>
              </li>
              <li>
                <div className="slide">
                  <div className="user-info">
                    <img src={user_2} alt="" />
                    <div>
                      <h3>Mahmoud Saber 2</h3>
                      <span>Abu Dhabi, UAE</span>
                    </div>
                  </div>
                  <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatem,
                     totam saepe vitae hic nisi fugit omnis tempora eveniet aut placeat fuga atque beatae nostrum, 
                    possimus cumque ea perferendis quae. Sunt!
                  </p>
                </div>
              </li>
              <li>
                <div className="slide">
                  <div className="user-info">
                    <img src={user_3} alt="" />
                    <div>
                      <h3>Zakaria 3</h3>
                      <span>Fes, Morocco</span>
                    </div>
                  </div>
                  <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatem,
                     totam saepe vitae hic nisi fugit omnis tempora eveniet aut placeat fuga atque beatae nostrum, 
                    possimus cumque ea perferendis quae. Sunt!
                  </p>
                </div>
              </li>
              <li>
                <div className="slide">
                  <div className="user-info">
                    <img src={user_4} alt="" />
                    <div>
                      <h3>John Doe 4</h3>
                      <span>Lonon, UK</span>
                    </div>
                  </div>
                  <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatem,
                     totam saepe vitae hic nisi fugit omnis tempora eveniet aut placeat fuga atque beatae nostrum, 
                    possimus cumque ea perferendis quae. Sunt!
                  </p>
                </div>
              </li>
            </ul>
        </div>
    </div>
  )
}

export default Testimonials