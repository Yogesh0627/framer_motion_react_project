import type { ProjectType } from "../types";
import {motion} from "framer-motion"
import SectionHeading from "./SectionHeading";

export const defaultProjects: ProjectType[] = [
    {
        title: "Portfolio Website",
        description: "A personal portfolio website showcasing my projects and skills.",
        src: "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2023/09/dragon-ball-z.jpg",
        href: "https://myportfolio.com",
    },
    {
        title: "E-commerce Store",
        description: "A full-stack e-commerce store with shopping cart and payment integration.",
        src: "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2023/09/naruto.jpg",
        href: "https://mystore.com",
    },
    {
        title: "Blog Platform",
        description: "A dynamic blog platform with rich-text editor and user authentication.",
        src: "https://th.bing.com/th/id/R.4770fc7d68fab35647a02bff71283fd4?rik=P2vmoNI9dGgQhA&riu=http%3a%2f%2fecx.images-amazon.com%2fimages%2fI%2f81dC73CrSUL._SL1500_.jpg&ehk=lzVll%2fcvmWoRniTaFvEpRXnB5paot6ILcW5h%2bT5qb7o%3d&risl=&pid=ImgRaw&r=0",
        href: "https://myblog.com",
    },
    {
        title: "Task Manager App",
        description: "A productivity app to manage daily tasks with deadlines and priorities.",
        src: "https://static1.srcdn.com/wordpress/wp-content/uploads/2023/07/one-piece-franchise-poster.jpg",
        href: "https://taskapp.com",
    },
    {
        title: "Weather Dashboard",
        description: "A weather forecasting dashboard showing real-time weather data worldwide.",
        src: "https://www.justwatch.com/images/poster/47162404/s718/black-clover.jpg",
        href: "https://weatherapp.com",
    },
    {
        title: "Skill Sync",
        description: "A weather forecasting dashboard showing real-time weather data worldwide.",
        src: "https://tse2.mm.bing.net/th/id/OIP.kDypla1prjThbmEAfthi6AHaKj?rs=1&pid=ImgDetMain&o=7&rm=3",
        href: "https://weatherapp.com",
    },
];




const Projects = ({projects = defaultProjects}:{projects?: ProjectType[]}) => {


    
    return (
    <div className="py-10">
          {/* <p className="max-w-lg pt-4 text-sm md:text-sm text-text-secondary">
              I love building web apps and products  that can impact million of lives.
          </p> */}
          <SectionHeading delay={0.2} >A lifetime in projects</SectionHeading>

          <div className="grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
                {projects.map((project, index) => (<div>

                    <motion.div key={project.title}
                    initial={{
                        opacity: 0,
                        filter: `blur(10px)`,
                        y: 10
                    }}
                    whileInView={{
                        opacity: 1,
                        filter: "blur(0px)",
                        y: 0
                    }}
                    transition={{
                        duration: 0.3,
                        delay: index * 0.1,
                        ease: "easeInOut"
                    }}
                    className="group relative mb-4"
                    >
                        <img src={project.src} alt={project.title} className="w-full h-[300px] rounded-xl object-cover transition duration-200 group-hover:scale-[1.02]" />
                        <h2 className="z-20 font-medium mt-2 tracking-tight text-neutral-500  dark:text-neutral-400">{project.title}</h2>
                        <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400 max-w-xs">{project.description}</p>
                    </motion.div>
                </div>))}
          </div>
    </div>
  )
}

export default Projects