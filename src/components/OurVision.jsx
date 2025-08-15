import React, {useEffect} from 'react'
import vissioncar from '../assets/ourcar9.png'
import { motion } from 'framer-motion'
import AOS from 'aos';
import 'aos/dist/aos.css';


const OurVision = () => {

  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: 'ease-in-sine',
      delay: 100,
    });
    AOS.refresh();
  }, [])

  return (
    <section className='bg-slate-50 py-10 overflow-hidden'>
      <motion.div 
      initial = {{opacity:0, y:200}}
      whileInView = {{opacity:1, y:0}}
      transition={{duration:1, delay:0.2}}
      className='text-center my-7'>
        <motion.h1 
        initial={{opacity:0, scale:0.5}}
        whileInView={{opacity:1, scale:1}}
        transition={{duration:1, delay:0.2}}
        className='font-Merriweather text-4xl lg:text-6xl font-bold'>Our <span className='text-red-500 '>Vision</span></motion.h1>
        <motion.p 
        initial={{opacity:0, scale:0.5}}
        whileInView={{opacity:1, scale:1}}
        transition={{duration:1, delay:0.2}}
        className='font-open-sans text-lg lg:text-xl'>Our vision statement.</motion.p>
      </motion.div>
      <div className='flex flex-col-reverse lg:flex-row items-center justify-center'>
              <div className='lg:w-1/2'>
                <img 
                data-aos="zoom-in"
                data-aos-duration="1500"
                src={vissioncar} alt="" />
              </div>
              <div className='lg:w-1/2 px-4 lg:px-0'>
                <motion.p 
                  initial = {{opacity:0, x:200}}
                  whileInView = {{opacity:1, x:0}}
                  transition={{duration:1, delay:0.2}}
                  className='font-open-sans'
              >
                To become the leading provider of mobility solutions, focusing on customer satisfaction, and adapting to the evolving automative landscape. We are focused on not just selling vehicles but also offering a seamless and enjoyable car-buying experience, providing excellent after-sales service and embracing new technologies like electric vehicles and digital sales platform. We also aim to foster strong relationships with our communities and contribute to a more sustainable future.
                </motion.p>
              </div>
      </div>
    </section>
  )
}

export default OurVision
