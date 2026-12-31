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
        'AWS EC2, ECS, CloudFormation, Cloudwatch, CDK; VMWare ESXi, Ansible, Docker, Kubernetes'
    ],
    ['Databases', 'AWS S3, DynamoDB; PostgreSQL, MongoDB'],
    ['Operating Systems', 'Windows, Linux, MacOS'],
    [
        'Languages',
        'French (native tongue), Chinese mandarin (maternal tongue), English (TOEIC 965/990)'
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
            fontSize="12px"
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
        <Heading as="h3" variant="section-title" mb={3}>
            {title}
        </Heading>
        {children}
    </Box>
)

const Detail = ({ icon, children }) => (
    <Flex align="center" gap={1} fontSize="11px" whiteSpace="nowrap">
        <Icon as={icon} />
        {children}
    </Flex>
)

const Entry = ({ title, date, location, children }) => (
    <ListItem>
        <Flex justify="space-between" align="center" wrap="wrap" columnGap={4}>
            <Box fontSize="15px">{title}</Box>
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

const Project = ({ name, image, imageFilter, children, ...props }) => (
    <Entry
        title={
            <Flex align="center" gap={2}>
                <b>{name}</b>
                <Image src={image} alt="" h={5} filter={imageFilter} />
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
                <Heading as="h2" fontSize="30px">
                    St&eacute;phane Gelibert
                </Heading>
                <Text
                    fontSize="13px"
                    color={useColorModeValue('teal', 'glassTeal')}
                >
                    <b>Software Engineer</b>, specializing in <b>DevOps</b> and{' '}
                    <b>Cloud</b>
                </Text>
                <Wrap spacingX={4} spacingY={1} mt={1} fontSize="13px">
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
                    <Job
                        role="Core Team Member"
                        company="GDSC EPITA"
                        href="https://gdsc.community.dev/epita/"
                        location="Le Kremlin-Bicêtre, France"
                        date="Sept. 2022 - Aug. 2023"
                    >
                        <ListItem>
                            Google Developer Student Clubs are community-driven
                            groups that are officially recognized by Google to
                            help students interested in technology and
                            development enhance their skills, collaborate on
                            projects, and connect with industry professionals.
                        </ListItem>
                    </Job>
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
                        name="ARS"
                        image="/images/resume/esxi.png"
                        date="Feb. 2023 - Dec. 2023"
                    >
                        Creation of an infrastructure associated with an Active
                        Directory, all virtualized on VMware ESXi. Configuration
                        of applications, security tools (MISP, Graylog, SNORT,
                        etc.) and networks.
                    </Project>
                    <Project
                        name="Forum International de la Cybersécurité"
                        image="/images/resume/fic.png"
                        imageFilter={useColorModeValue('invert(1)', 'none')}
                        date="Mar. 2023 - Dec. 2023"
                    >
                        Creation of forensics challenges with different levels
                        of difficulty (OSINT, Reverse, etc.). The challenges
                        will be presented for the ECC (European Cyber Cup)
                        during the FIC (Forum International de la
                        Cybersécurité).
                    </Project>
                    <Project
                        name="Tiger Compiler"
                        image="/images/resume/Cplusplus.svg"
                        date="Mar. 2022 - Apr. 2022"
                    >
                        Compiler for the toy language{' '}
                        <ExternalLink href="https://assignments.lrde.epita.fr/reference_manual/reference_manual.html">
                            Tiger
                        </ExternalLink>
                        , used Flex/Bison.
                    </Project>
                    <Project
                        name="42sh"
                        image="/images/resume/C.svg"
                        date="Nov. 2021 - Dec. 2021"
                    >
                        POSIX shell written within a group of 4 students.
                    </Project>
                </List>
            </Block>

            <Text mt={4}>
                ... and many more on my{' '}
                <ExternalLink href="https://github.com/ShinysArc">
                    GitHub
                </ExternalLink>{' '}
                / <Link href={`${SITE_URL}/projects`}>website</Link>.
            </Text>
            <Text mt={3} align="center" fontSize="11px" opacity={0.7}>
                An up-to-date version of this resume is available{' '}
                <Link href={`${SITE_URL}/resume`}>here</Link>.
            </Text>
        </Sheet>
        <DownloadButton />
    </Layout>
)

export { getTranslatedServerSideProps as getServerSideProps } from '../lib/page-props'

export default Resume
