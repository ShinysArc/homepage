import { Page, Name } from '../components/page'
import styles from '../styles/Resume.module.css'
import Layout from '../components/layouts/article'
import {
    IoCalendarOutline,
    IoGlobeOutline,
    IoLocationOutline,
    IoLogoLinkedin,
    IoMailOutline
} from 'react-icons/io5'
import {
    Box,
    Button,
    Heading,
    Image,
    Link,
    useColorModeValue
} from '@chakra-ui/react'

const SITE_URL = 'https://stephanegelibert.com'

const Section = ({ title, children }) => (
    <div className={styles.section}>
        <Heading variant="section-title">{title}</Heading>
        {children}
    </div>
)

const Location = ({ children }) => (
    <div className={styles.location}>
        <IoLocationOutline className={styles['icon-font']} /> {children}
    </div>
)

const Period = ({ children }) => (
    <div className={styles.date}>
        <IoCalendarOutline className={styles['icon-font']} /> {children}
    </div>
)

const Experience = ({ role, company, href, location, date, children }) => (
    <div className={styles['experience-content']}>
        <div className={styles['experience-header']}>
            <div className={styles.subtitle}>
                <span className={styles.emphasize}>{role}</span> at{' '}
                <Link
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    href={href}
                >
                    {company}
                </Link>
            </div>
            <div className={styles['experience-icons']}>
                <Location>{location}</Location>
                <Period>{date}</Period>
            </div>
        </div>
        <div className={styles.text}>
            <ul>{children}</ul>
        </div>
    </div>
)

const Skill = ({ title, children }) => (
    <div className={styles['skills-header']}>
        <span className={styles.emphasize}>{title}</span>
        <span className={styles['skills-list']}>{children}</span>
    </div>
)

const Project = ({ title, image, alt, date, children }) => (
    <div className={styles.project}>
        <div>
            <div className={styles['projects-header']}>
                <div className={styles.subtitle}>
                    <span className={styles.emphasize}>{title}</span>
                    <Image
                        className={styles['projects-image']}
                        src={image}
                        alt={alt}
                    />
                </div>
                <Period>{date}</Period>
            </div>
            <div className={styles.text}>{children}</div>
        </div>
    </div>
)

const ResumeContent = () => (
    <div className={styles.resume}>
        <Page>
            <Name>Stéphane Gelibert</Name>
            <Box
                className={styles.description}
                color={useColorModeValue('teal', 'glassTeal')}
            >
                <span className={styles['description-emphasize']}>
                    Software Engineer
                </span>
                , specializing in{' '}
                <span className={styles['description-emphasize']}>DevOps</span>{' '}
                and{' '}
                <span className={styles['description-emphasize']}>Cloud</span>
            </Box>

            <div className={styles.contact}>
                <Link
                    className={styles['contact-item']}
                    target="_blank"
                    href="https://www.google.com/maps/place/Berlin"
                >
                    <IoLocationOutline className={styles['icon-font']} />
                    Berlin, Germany
                </Link>

                <Link
                    className={styles['contact-item']}
                    target="_blank"
                    href={SITE_URL}
                >
                    <IoGlobeOutline className={styles['icon-font']} />
                    stephanegelibert.com
                </Link>

                <Link
                    className={styles['contact-item']}
                    target="_blank"
                    href="mailto:contact@stephanegelibert.com"
                >
                    <IoMailOutline className={styles['icon-font']} />
                    contact@stephanegelibert.com
                </Link>

                <Link
                    className={styles['contact-item']}
                    target="_blank"
                    href="https://www.linkedin.com/in/stephane-gelibert/"
                >
                    <IoLogoLinkedin className={styles['icon-font']} />
                    stephane-gelibert
                </Link>
            </div>

            <Section title="Education">
                <div className={styles.education}>
                    <div className={styles.item}>
                        <div className={styles.subtitle}>
                            <span className={styles.emphasize}>
                                <Link
                                    target="_blank"
                                    href="https://www.epita.fr/en/"
                                >
                                    École Pour l&apos;Informatique et les
                                    Techniques Avancées - EPITA
                                </Link>
                            </span>
                            &nbsp;(M.Eng. in Computer Science)
                        </div>

                        <div className={styles['education-icons']}>
                            <Location>Paris, France</Location>
                            <Period>Sep. 2018 - Aug. 2024</Period>
                        </div>

                        <div className={styles.text}>
                            <ul>
                                <li>Systems, Network, Security (SRS major)</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Section>

            <Section title="Experience">
                <div className={styles.experience}>
                    <Experience
                        role="Software Engineer"
                        company="Amazon Web Services"
                        href="https://aws.amazon.com"
                        location="Berlin, DE"
                        date="Oct. 2024 - Present"
                    >
                        <li>
                            Currently working on{' '}
                            <Link
                                target="_blank"
                                rel="nofollow noopener noreferrer"
                                href="https://aws.amazon.com/codebuild/"
                            >
                                AWS CodeBuild
                            </Link>
                            , a fully managed continuous integration service
                            that compiles source code, runs tests, and produces
                            ready-to-deploy software packages.
                        </li>
                        <li>
                            Worked on AWS MDE, a fully managed service that
                            provides secure, scalable, and sandboxed compute
                            containers for software development, powering and
                            integrating with various AWS and third-party
                            services.
                        </li>
                    </Experience>
                    <Experience
                        role="Site Reliability Engineer Intern"
                        company="Criteo"
                        href="https://www.criteo.com"
                        location="Paris, FR"
                        date="Feb. 2024 - Aug. 2024"
                    >
                        <li>
                            Tasked with the integration of a new PostgreSQL
                            database into the company&apos;s infrastructure
                            leveraging Kubernetes orchestration
                        </li>
                    </Experience>
                    <Experience
                        role="Software Engineer Intern"
                        company="Odin Vision"
                        href="https://odin-vision.com"
                        location="London, UK"
                        date="Sept. 2022 - Jan. 2023"
                    >
                        <li>
                            Worked on the company&apos;s main product called
                            CADDIE by developing new features and fixing bugs.
                            Implemented a feature that improved the speed of
                            tumor predictions by 9 times.
                        </li>
                    </Experience>
                    <Experience
                        role="Core Team Member"
                        company="GDSC EPITA"
                        href="https://gdsc.community.dev/epita/"
                        location="Le Kremlin-Bicêtre, FR"
                        date="Sept. 2022 - Aug. 2023"
                    >
                        <li>
                            Google Developer Student Clubs are community-driven
                            groups that are officially recognized by Google to
                            help students interested in technology and
                            development enhance their skills, collaborate on
                            projects, and connect with industry professionals
                        </li>
                    </Experience>
                </div>
            </Section>

            <Section title="Skills">
                <div className={styles.skills}>
                    <div className={styles['skills-content']}>
                        <Skill title="Programming">
                            Golang, C, C++, C#, Python, Java, JavaScript,
                            TypeScript
                        </Skill>
                        <Skill title="Tools">
                            AWS EC2, ECS, CloudFormation, Cloudwatch, CDK;
                            VMWare ESXi, Ansible, Docker, Kubernetes
                        </Skill>
                        <Skill title="Databases">
                            AWS S3, DynamoDB; PostgreSQL, MongoDB
                        </Skill>
                        <Skill title="Operating Systems">
                            Windows, Linux, MacOS
                        </Skill>
                        <Skill title="Languages">
                            French (native tongue), Chinese mandarin (maternal
                            tongue), English (TOEIC 965/990)
                        </Skill>
                    </div>
                </div>
            </Section>

            <Section title="Projects">
                <div className={styles.projects}>
                    <Project
                        title="ARS"
                        image="/images/resume/esxi.png"
                        alt="Esxi"
                        date="Feb. 2023 - Dec. 2023"
                    >
                        Creation of an infrastructure associated with an Active
                        Directory, all virtualized on VMware ESXi. Configuration
                        of applications, security tools (MISP, Graylog, SNORT,
                        etc.) and networks.
                    </Project>

                    <Project
                        title="Forum International de la Cybersécurité"
                        image="/images/resume/fic.png"
                        alt="Fic"
                        date="Mar. 2023 - Dec. 2023"
                    >
                        Creation of forensics challenges with different levels
                        of difficulty (OSINT, Reverse, etc.). The challenges
                        will be presented for the ECC (European Cyber Cup)
                        during the FIC (Forum International de la
                        Cybersécurité).
                    </Project>

                    <Project
                        title="Tiger Compiler"
                        image="/images/resume/Cplusplus.svg"
                        alt="Cplusplus"
                        date="Mar. 2022 - Apr. 2022"
                    >
                        Compiler for the toy language{' '}
                        <Link
                            target="_blank"
                            href="https://assignments.lrde.epita.fr/reference_manual/reference_manual.html"
                        >
                            Tiger
                        </Link>
                        , used Flex/Bison.
                    </Project>

                    <Project
                        title="42sh"
                        image="/images/resume/C.svg"
                        alt="C"
                        date="Nov. 2021 - Dec. 2021"
                    >
                        POSIX shell written within a group of 4 students.
                    </Project>
                </div>
            </Section>

            <div className={styles.section}>
                ... and many more on my{' '}
                <Link target="_blank" href="https://github.com/ShinysArc">
                    GitHub
                </Link>{' '}
                / <Link href={SITE_URL}>website</Link>.
            </div>

            <div className={styles.footer}>
                An up-to-date version of this resume is available{' '}
                <Link target="_blank" href={`${SITE_URL}/resume`}>
                    here
                </Link>
                .
            </div>
        </Page>
    </div>
)

const DownloadButton = () => {
    const theme = useColorModeValue('light', 'dark')
    return (
        <Box align="center" my={4}>
            <Button
                as="a"
                href={`/api/download?theme=${theme}`}
                rel="noreferrer"
                target="_blank"
                colorScheme="teal"
            >
                Download PDF
            </Button>
        </Box>
    )
}

const Resume = () => (
    <Layout title="Resume">
        <ResumeContent />
        <DownloadButton />
    </Layout>
)

export { getTranslatedServerSideProps as getServerSideProps } from '../lib/page-props'

export default Resume
