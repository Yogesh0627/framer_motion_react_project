import Container from "../components/Container";
import Heading from "../components/Heading";
import Projects, { defaultProjects } from "../components/Projects";
import SubHeading from "../components/SubHeading";
import Testimonials from "../components/Testimonials";

const MyPortfolio = () => {
    return (
        <div className="flex min-h-screen items-start justify-start">
            <Container className="min-h-screen px-10 md:pt-20 md:pb-10">
                <Heading>Yogesh Chauhan</Heading>
                <SubHeading>
                    I'm a software engineer with passion for building scalable and efficient
                    systems. I'm currently as a software engineer at WorkCompanion.
                </SubHeading>

                <Projects projects={defaultProjects.slice(0,3)}/>
                <Testimonials/>
            </Container>
        </div>
    );
};

export default MyPortfolio;
