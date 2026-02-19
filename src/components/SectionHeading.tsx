import {motion} from 'framer-motion'
import { cn } from '../utils/cn'
const SectionHeading = ({children, delay = 0, className}:{children:string, delay?: number, className?:string}) => {
  return (
      <h2 className={cn("max-w-lg pt-4 text-sm font-normal md:text-sm", className)}>
        {children.split(" ").map((word,  idx)=> (
            <motion.span
            initial={{
                opacity: 0,
                y: 5,
                filter: "blur(2px)"
            }}
            whileInView={{
                opacity: 1,
                y: 0,
                filter: 'blur(0px)'
            }}

            transition= {{
                delay: delay + idx * 0.05,
                duration: 0.3,
                ease: "easeInOut"
            }}
            viewport={{once: true}}
            className='inline-block'
            >
                {word} &nbsp;
            </motion.span>
        ))}
    </h2>
  )
}

export default SectionHeading