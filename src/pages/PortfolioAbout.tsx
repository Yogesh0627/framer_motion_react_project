import Container from "../components/Container"
import Heading from "../components/Heading"
import SubHeading from "../components/SubHeading"
import Timeline from "../components/Timeline"


const PortfolioAbout = () => {
    return (
        <div className="flex min-h-screen items-start justify-start">
            <Container className="min-h-screen px-10 md:pt-20 md:pb-10">
                <Heading>About Me</Heading>
                <SubHeading>
                    I'm a software engineer with passion for building scalable and efficient
                    systems. I'm currently as a software engineer at WorkCompanion.
                </SubHeading>
                <p className="max-w-lg pt-4 text-sm md:text-sm text-text-secondary">
                    I love to travel and explore new places. I'm big a fan of nature and adventure. I'm also a big fan of technology and innovation.
                </p>
                <p className="max-w-lg pt-4 text-sm md:text-sm text-text-secondary">
                    Here's the timeline of my achievements.
                </p>

                <Timeline />

            </Container>
        </div>
    )
}

export default PortfolioAbout