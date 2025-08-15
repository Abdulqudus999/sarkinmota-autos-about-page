import React from 'react'
import ceo from '../assets/mybrada2.png'
import { motion } from 'framer-motion'
import { FadeUp } from '../utility/Animation';

const CEOSarkinMota = () => {
  return (
    <div className='overflow-hidden'>
            <div className='flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-0'>
                    <div className='lg:w-1/2'>
                      <motion.img 
                      initial={{opacity:0, scale:0.5}}
                      whileInView={{opacity:1, scale:1}}
                      transition={{duration:1.4, delay:0}}
                      src={ceo} alt="" className='w-[300px] mx-auto rounded-3xl border-4 border-red-200' />
                    </div>
                    <div className='lg:w-1/2 px-4 lg:px-0'>
                      <motion.p 
                        initial = {{opacity:0, x:200}}
                        whileInView = {{opacity:1, x:0}}
                        transition={{duration:1, delay:0.2}}
                        className='lg:leading-14 lg:text-center mx-4'
                    >
                      <span className='font-bold'>Dr Aliyu Mohammad (Sarkin Motochin Kasar Hausa)</span> is the CEO of Sarkin Mota Autos, He was born and raised in Abuja, he developed the passion for cars early and transition that passion into a business, he is known for his online presence and his ability to connect with customers. He always emphasizes the importance of aligning one's passion with their business.
                      <span className='block'>He likes to encourage young entrepreneurs to think outside their immediate environment and seek exposure to new ideas and experiences, he believes that creativity and problem-solving are crucial for success in entrepreneurship.</span>
                      </motion.p>
                    </div>
            </div>
    </div>
  )
}

export default CEOSarkinMota
