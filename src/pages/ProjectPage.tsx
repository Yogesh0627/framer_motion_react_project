import Container from "../components/Container"
import Heading from "../components/Heading"
import Projects from "../components/Projects"
import SubHeading from "../components/SubHeading"


const ProjectPage = () => {
    return (
        <div className="flex min-h-screen items-start justify-start">
            <Container className="min-h-screen px-10 md:pt-20 md:pb-10">
                <Heading >Projects</Heading>
                <SubHeading>
                    I'm a software engineer with passion for building scalable and efficient
                    systems. I'm currently as a software engineer at WorkCompanion.
                </SubHeading>

                <Projects />

            </Container>
        </div>
    )
}

export default ProjectPage