import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function App() {
  const Data = [
    {
      id: "1",
      image: "assets/images/image-tanya.jpg",
      message: "I've been interested in coding for a while but never taken the jump, until now. I couldn't recommend this course enough. I'm now in the job of my dreams and so excited about the future. ",
      name: "Tanya Sinclair",
      job: "UX Engineer"
    },
    {
      id: "2",
      image: "assets/images/image-john.jpg",
      message: "If you want to lay the best foundation possible I'd recommend taking this course. The depth the instructors go into is incredible. I now feel so confident about starting up as a professional developer. ",
      name: "John Tarkpor",
      job: "Junior Front-end Developer"
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const currentPerson = Data[currentIndex]
  const [direction, setDirection] = useState(0)

  // Framer Motion Variants
  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 200 : -200,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 200 : -200,
      opacity: 0,
    })
  }

  // Function to handle keyboard navigation
  function handleKeyDown(e) {
    if (e.key === "ArrowLeft") {
      setCurrentIndex(currentIndex === 0 ? Data.length - 1 : currentIndex - 1)
      setDirection(-1)
    } else if (e.key === "ArrowRight") {
      setCurrentIndex(currentIndex === Data.length - 1 ? 0 : currentIndex + 1)
      setDirection(1)
    }
  }

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [currentIndex])

  return (
    <>
      <div className='flex flex-col text-center px-[clamp(1.2rem,6vw,10rem)] py-[clamp(2rem,4vw,4rem)] font-Inter md:text-left'>
        <div className='flex flex-col gap-[2rem] overflow-hidden md:flex-row-reverse md:items-center md:gap-[0]'>
          <img src="assets/images/pattern-bg.svg" alt="" className='absolute z-[-1] translate-y-[-1.5rem] translate-x-[-1rem] w-[clamp(22rem,70vw,45rem)] pointer-events-none md:translate-y-[0] md:translate-x-[0]' />
          <AnimatePresence mode='wait' custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              className='flex flex-col items-center relative'
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <img src={currentPerson.image} alt="" className='rounded-[10px] w-[95%] md:w-[100rem] md:-translate-x-[3rem]' />

              <div className='-translate-y-[50%] bg-[#fff] flex gap-[2rem] p-[0.8rem] rounded-[100px] shadow-[0px_15px_25px_10px_#babacf] md:-translate-x-[13rem] md:shadow-[20px_0px_100px_10px_#202046]'>
                <button type='button' onClick={() => { currentIndex === 0 ? setCurrentIndex(Data.length - 1) : setCurrentIndex(currentIndex - 1), setDirection(-1) }} className='cursor-pointer'>
                  <img src="assets/images/icon-prev.svg" alt="" className='w-[0.7rem]' />
                </button>
                <button type='button' onClick={() => { currentIndex === Data.length - 1 ? setCurrentIndex(0) : setCurrentIndex(currentIndex + 1), setDirection(1) }} className='cursor-pointer'>
                  <img src="assets/images/icon-next.svg" alt="" className='w-[0.75rem]' />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className='flex flex-col gap-[1rem] relative'>
            <p className='text-[#202046] text-[clamp(1rem,2.5vw,1.5rem)]'>" {currentPerson.message} "</p>
            <img src="assets/images/pattern-quotes.svg" alt="" className='absolute w-[4rem] left-[50%] translate-x-[-50%] top-[-1.5rem] pointer-events-none md:left-[10rem] md:w-[5rem]' />

            <div className='flex flex-col md:flex-row md:gap-[1rem]'>
              <h1 className='font-[700] text-[clamp(1rem,1.2vw,1.3rem)]'>{currentPerson.name}</h1>
              <p className='text-[#babacf] font-[500] text-[clamp(1rem,1.2vw,1.3rem)]'>{currentPerson.job}</p>
            </div>
          </div>
        </div>

        <img src="assets/images/pattern-curve.svg" alt="" className='fixed bottom-[0] left-[0] pointer-events-none z-[-1] w-[clamp(20rem,25vw,30rem)]' />
      </div>
    </>
  )
}

export default App
