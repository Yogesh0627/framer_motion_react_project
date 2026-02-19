import { IconBrandGithub, IconBrandLinkedin, IconBrandX } from "@tabler/icons-react"
import { Link } from "react-router-dom"
import Container from "./Container"


const Footer = () => {
  return (
    <Container className="flex justify-between py-3 px-10 border-t border-neutral-100">
          <p className=" text-xs text-neutral-500">Built with love by Manu Arora</p>
        <div className="flex items-center justify-center gap-4">

            <Link to="#"> 
                <IconBrandX className="size-4 text-neutral-500 hover:text-neutral-700"/>
            </Link>
            <Link to="#"> 
                <IconBrandLinkedin className="size-4 text-neutral-500 hover:text-neutral-700"/>
            </Link>
            <Link to="#"> 
                <IconBrandGithub className="size-4 text-neutral-500 hover:text-neutral-700"/>
            </Link>
        </div>
    </Container>
  )
}

export default Footer