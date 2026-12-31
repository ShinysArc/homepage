import {
    Box,
    Button,
    Flex,
    Heading,
    Icon,
    Image,
    Link,
    List,
    ListItem,
    Text,
    UnorderedList,
    Wrap,
    WrapItem,
    useColorModeValue
} from '@chakra-ui/react'
import {
    IoCalendarOutline,
    IoGlobeOutline,
    IoLocationOutline,
    IoLogoLinkedin,
    IoMailOutline
} from 'react-icons/io5'
import Layout from '../components/layouts/article'
import { BioYear } from '../components/bio'

const A4_WIDTH = '210mm'
const A4_HEIGHT = '297mm'
const SITE_URL = 'https://stephanegelibert.com'

const CONTACTS = [
    {
        icon: IoLocationOutline,
        label: 'Berlin, Germany',
        href: 'https://www.google.com/maps/place/Berlin'
    },
    { icon: IoGlobeOutline, label: 'stephanegelibert.com', href: SITE_URL },
    {
        icon: IoMailOutline,
        label: 'contact@stephanegelibert.com',
        href: 'mailto:contact@stephanegelibert.com'
    },
    {
        icon: IoLogoLinkedin,
        label: 'stephane-gelibert',
        href: 'https://www.linkedin.com/in/stephane-gelibert/'
    }
]

const SKILLS = [
    ['Programming', 'Golang, C, C++, C#, Python, Java, JavaScript, TypeScript'],
    [
        'Tools',
        'AWS EC2, ECS, CloudFormation, CloudWatch, CDK; VMware ESXi, Ansible, Docker, Kubernetes, NixOS'
    ],
    [
        'AI',
        'Kiro, Claude; spec-driven development, building AI agents, software factories, MCP'
    ],
    ['Databases', 'AWS S3, DynamoDB; PostgreSQL, MongoDB'],
    ['Operating Systems', 'Windows, Linux, macOS'],
    [
        'Languages',
        'French (native), Mandarin Chinese (native), English (TOEIC 965/990)'
    ]
]

const SHEET_WIDTH = `min(${A4_WIDTH}, 100vw - 16px)`

const Sheet = props => (
    <Box
        width={SHEET_WIDTH}
        marginLeft={`calc(50% - ${SHEET_WIDTH} / 2)`}
        minHeight={0}
        marginTop={2}
        boxShadow="1px 1px 10px 1px rgba(0, 0, 0, 0.4)"
        sx={{
            aspectRatio: '210 / 297',
            '@media print': {
                width: A4_WIDTH,
                margin: 0,
                boxShadow: 'none'
            }
        }}
    >
        <Flex
            direction="column"
            justify="space-between"
            width={A4_WIDTH}
            height={A4_HEIGHT}
            paddingX="11mm"
            paddingY="6mm"
            fontFamily="heading"
            fontSize="13px"
            lineHeight={1.5}
            transformOrigin="top left"
            transform={`scale(tan(atan2(${SHEET_WIDTH}, ${A4_WIDTH})))`}
            sx={{
                textSizeAdjust: '100%',
                '@media print': { transform: 'none' }
            }}
            {...props}
        />
    </Box>
)

const ExternalLink = props => (
    <Link target="_blank" rel="noopener noreferrer" {...props} />
)

const Block = ({ title, children }) => (
    <Box mt={4}>
        <Heading as="h3" variant="section-title" fontSize="22px" mb={3}>
            {title}
        </Heading>
        {children}
    </Box>
)

const Detail = ({ icon, children }) => (
    <Flex align="center" gap={1} fontSize="12px" whiteSpace="nowrap">
        <Icon as={icon} />
        {children}
    </Flex>
)

const Entry = ({ title, date, location, children }) => (
    <ListItem>
        <Flex justify="space-between" align="center" wrap="wrap" columnGap={4}>
            <Box fontSize="16px">{title}</Box>
            <Flex gap={5}>
                {location && (
                    <Detail icon={IoLocationOutline}>{location}</Detail>
                )}
                <Detail icon={IoCalendarOutline}>{date}</Detail>
            </Flex>
        </Flex>
        {children}
    </ListItem>
)

const Job = ({ role, company, href, children, ...props }) => (
    <Entry
        title={
            <>
                <b>{role}</b> at{' '}
                <ExternalLink href={href}>{company}</ExternalLink>
            </>
        }
        {...props}
    >
        <UnorderedList ml={0}>{children}</UnorderedList>
    </Entry>
)

const Project = ({
    name,
    href,
    context,
    image,
    imageFilter,
    children,
    ...props
}) => (
    <Entry
        title={
            <Flex align="center" gap={2}>
                <b>
                    {href ? (
                        <ExternalLink href={href}>{name}</ExternalLink>
                    ) : (
                        name
                    )}
                </b>
                {context}
                {image && (
                    <Image src={image} alt="" h={5} filter={imageFilter} />
                )}
            </Flex>
        }
        {...props}
    >
        <Text>{children}</Text>
    </Entry>
)

const DownloadButton = () => {
    const theme = useColorModeValue('light', 'dark')
    return (
        <Box align="center" my={4} sx={{ '@media print': { display: 'none' } }}>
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
        <Sheet>
            <Box>
                <Heading as="h2" fontSize="34px">
                    St&eacute;phane Gelibert
                </Heading>
                <Text
                    fontSize="14px"
                    color={useColorModeValue('teal', 'glassTeal')}
                >
                    <b>Software Engineer</b>, specializing in <b>DevOps</b> and{' '}
                    <b>Cloud</b>
                </Text>
                <Wrap spacingX={4} spacingY={1} mt={1} fontSize="14px">
                    {CONTACTS.map(({ icon, label, href }) => (
                        <WrapItem key={label}>
                            <ExternalLink
                                href={href}
                                display="inline-flex"
                                alignItems="center"
                                gap={1}
                            >
                                <Icon as={icon} />
                                {label}
                            </ExternalLink>
                        </WrapItem>
                    ))}
                </Wrap>
            </Box>

            <Block title="Experience">
                <List spacing={2}>
                    <Job
                        role="Software Engineer"
                        company="Amazon Web Services"
                        href="https://aws.amazon.com"
                        location="Berlin, Germany"
                        date="Oct. 2024 - Present"
                    >
                        <ListItem>
                            Currently working on{' '}
                            <ExternalLink href="https://aws.amazon.com/codebuild/">
                                AWS CodeBuild
                            </ExternalLink>
                            , a fully managed continuous integration service
                            that compiles source code, runs tests, and produces
                            ready-to-deploy software packages.
                        </ListItem>
                        <ListItem>
                            Worked on AWS MDE, a fully managed service that
                            provides secure, scalable, and sandboxed compute
                            containers for software development, powering and
                            integrating with various AWS and third-party
                            services.
                        </ListItem>
                    </Job>
                    <Job
                        role="Site Reliability Engineer Intern"
                        company="Criteo"
                        href="https://www.criteo.com"
                        location="Paris, France"
                        date="Feb. 2024 - Aug. 2024"
                    >
                        <ListItem>
                            Tasked with the integration of a new PostgreSQL
                            database into the company&apos;s infrastructure
                            leveraging Kubernetes orchestration.
                        </ListItem>
                    </Job>
                    <Job
                        role="Software Engineer Intern"
                        company="Odin Vision"
                        href="https://odin-vision.com"
                        location="London, UK"
                        date="Sept. 2022 - Jan. 2023"
                    >
                        <ListItem>
                            Worked on the company&apos;s main product called
                            CADDIE by developing new features and fixing bugs.
                            Implemented a feature that improved the speed of
                            tumor predictions by 9 times.
                        </ListItem>
                    </Job>
                </List>
            </Block>

            <Block title="Education">
                <List>
                    <Entry
                        title={
                            <>
                                <ExternalLink href="https://www.epita.fr/en/">
                                    <b>
                                        École Pour l&apos;Informatique et les
                                        Techniques Avancées - EPITA
                                    </b>
                                </ExternalLink>{' '}
                                (M.Eng. in Computer Science)
                            </>
                        }
                        date="Sep. 2018 - Aug. 2024"
                        location="Paris, France"
                    >
                        <UnorderedList ml={0}>
                            <ListItem>
                                Systems, Network, Security (SRS major)
                            </ListItem>
                        </UnorderedList>
                    </Entry>
                </List>
            </Block>

            <Block title="Skills">
                <List>
                    {SKILLS.map(([name, content]) => (
                        <ListItem key={name}>
                            <BioYear>{name}</BioYear>
                            {content}
                        </ListItem>
                    ))}
                </List>
            </Block>

            <Block title="Projects">
                <List spacing={2}>
                    <Project
                        name="Lambda MicroVM compute for AWS CodeBuild"
                        href="https://aws.amazon.com/about-aws/whats-new/2026/12/codebuild-lambda-microvm-support/"
                        context="at Amazon Web Services"
                        date="Dec. 2026"
                    >
                        Helped build and launch a new compute option that gives
                        each customer build its own isolated MicroVM, with fast
                        startup, Docker support and up to 8 hours of run time.
                        Available in 21 regions.
                    </Project>
                    <Project
                        name="Sanctuary"
                        context="self-hosted infrastructure"
                        date="Apr. 2025 - Present"
                    >
                        Runs media, photo, file and password services for
                        friends and family on a server I built. Migrated it from
                        Docker Compose to a fully declarative NixOS setup with
                        pinned versions, encrypted secrets, single sign-on, and
                        monitoring with alerts.
                    </Project>
                    <Project
                        name="Forum International de la Cybersécurité"
                        image="/images/resume/fic.png"
                        imageFilter={useColorModeValue('invert(1)', 'none')}
                        date="Mar. 2023 - Dec. 2023"
                    >
                        Created forensics challenges of varying difficulty
                        (OSINT, reverse engineering, etc.) for the European
                        Cyber Cup (ECC) at the FIC.
                    </Project>
                </List>
                <Text mt={2}>
                    More on my{' '}
                    <ExternalLink href="https://github.com/ShinysArc">
                        GitHub
                    </ExternalLink>{' '}
                    and <Link href={`${SITE_URL}/projects`}>website</Link>.
                </Text>
            </Block>

            <Text mt={3} align="center" fontSize="12px" opacity={0.7}>
                An up-to-date version of this resume is available{' '}
                <Link href={`${SITE_URL}/resume`}>here</Link>.
            </Text>
        </Sheet>
        <DownloadButton />
    </Layout>
)

export { getTranslatedServerSideProps as getServerSideProps } from '../lib/page-props'

export default Resume
