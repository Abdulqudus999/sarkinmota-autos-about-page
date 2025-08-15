import { Star } from 'lucide-react'
import React from 'react'
import TestimonialsCards from './TestimonialsCards'
import { motion } from 'motion/react'
import testyImage1 from '../assets/testimonial1.jpeg'
import testyImage2 from '../assets/testimonial2.jpg'
import testyImage3 from '../assets/testimonial3.jpeg'
import Slider from 'react-slick';

const Testimonials = () => {
  const icon = <Star/>
  const testimonialData = [
    {
      id: 0,
      img: testyImage1,
      name: "Abdulsalam Abdulqudus",
      prof: 'Lawyer',
      messsage: "I will go back again because of the excellent customer service and high quality vehicles, they really know their cars well, you won't find a better car dealership anywhere else.",
      stars: icon
    },
    {
      id: 1,
      img: testyImage2,
      name: "Garba Yahaya",
      prof: 'Engineer',
      messsage: "Great service, friendly and professional employees.Gave me a great deal, car with 12 months warranty and MOT, with home delivery.",
      stars: icon
    },
    {
      id: 2,
      img: testyImage3,
      name: "John Tolu",
      prof: 'Doctor',
      messsage: "I really thank you for all the time and help you offered in making this experience of buying my dream car smooth, memorable and pleasant.",
      stars: icon
    },
  ];
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
        }
      },
            {
        breakpoint: 756,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        }
      },
            {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      },
    ]
  }
  return (
    <div>
      <motion.div 
            initial = {{opacity:0, y:200}}
            whileInView = {{opacity:1, y:0}}
            transition={{duration:1, delay:0.2}}
            className='text-center mt-7 mb-10'>
              <motion.h1 
              initial={{opacity:0, scale:0.5}}
              whileInView={{opacity:1, scale:1}}
              transition={{duration:1, delay:0.2}}
              className='font-Merriweather text-4xl lg:text-6xl font-bold'>What Our <span className='text-red-500 '>Client Say </span>About Us</motion.h1>
              <motion.p 
              initial={{opacity:0, scale:0.5}}
              whileInView={{opacity:1, scale:1}}
              transition={{duration:1, delay:0.2}}
              className='font-open-sans text-lg lg:text-xl'>Few of some of the remarks of our customers</motion.p>
            </motion.div>
    <div className='flex flex-col lg:flex-row gap-18 items-center justify-center'>
    
      {
        testimonialData.map((testimonial)=>(
          <TestimonialsCards key={testimonial.id} img={testimonial.img} name={testimonial.name} prof={testimonial.prof} message={testimonial.messsage} stars={testimonial.stars}/>
        ))
      }
    

    </div>
    </div>
  )
}

export default Testimonials
