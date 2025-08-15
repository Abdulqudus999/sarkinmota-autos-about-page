import React, { useEffect} from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';

const TestimonialsCards = ({id, img, name, prof, message,stars}) => {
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
    
      <div 
      data-aos="fade-up"
      data-aos-delay='800'
      className="text-sm w-80 border border-gray-300 pb-6 rounded-lg bg-white shadow-[0px_4px_15px_0px] shadow-black/5 mt-10" key={id}>
        <div className="flex flex-col items-center px-5 py-4 relative">
            <img className="h-24 w-24 absolute -top-14 rounded-full" src={img} alt="userImage1" />
            <div className="pt-8 text-center">
                <h1 className="text-lg font-medium text-gray-800">{name}</h1>
                <p className="text-gray-800/80">{prof}</p>
            </div>
        </div>
        <p className="text-gray-500 px-6 text-center">{message}</p>
        <div className="flex justify-center gap-0.5 pt-4 text-yellow-300">
          {stars}{stars}{stars}{stars}{stars}
        </div>
        </div>
    
  )
}

export default TestimonialsCards
