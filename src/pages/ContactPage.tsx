import ContactForm from "../components/ContactForm"
import Container from "../components/Container"
import Heading from "../components/Heading"
import SubHeading from "../components/SubHeading"

const ContactPage = () => {
    return (
        <div className="flex min-h-screen items-start justify-start">
            <Container className="min-h-screen px-10 md:pt-20 md:pb-10">
                <Heading >Contact Me</Heading>
                <SubHeading>
                    I'm open to freelancing offers. Reach  out to me to inquire more about my work.
                </SubHeading>

                <ContactForm />
            </Container>
        </div>
    )
}

export default ContactPage