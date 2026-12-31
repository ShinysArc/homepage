import NextLink from 'next/link'
import {
    Button,
    Container,
    Badge,
    Box,
    Heading,
    Image,
    Link,
    List,
    ListItem,
    Icon,
    useColorModeValue
} from '@chakra-ui/react'
import { ChevronRightIcon } from '@chakra-ui/icons'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import Paragraph from '../components/paragraph'
import { BioSection, BioYear } from '../components/bio'
import {
    IoLogoGithub,
    IoLogoLinkedin,
    IoLogoInstagram,
    IoMail
} from 'react-icons/io5'
import { Trans, useTranslation } from 'next-i18next'

const ExternalLink = props => (
    <Link target="_blank" rel="noopener noreferrer" {...props} />
)

const ABOUT_LINKS = {
    aws: <ExternalLink href="https://aws.amazon.com" />,
    codebuild: <ExternalLink href="https://aws.amazon.com/codebuild/" />,
    microvm: (
        <ExternalLink href="https://aws.amazon.com/about-aws/whats-new/2026/12/codebuild-lambda-microvm-support/" />
    ),
    resume: <Link as={NextLink} href="/resume" />,
    mail: <Link href="mailto:contact@stephanegelibert.com" />
}

const Page = () => {
    const { t } = useTranslation('common')
    return (
        <Layout>
            <Container>
                <Box
                    borderRadius="lg"
                    bg={useColorModeValue('whiteAlpha.500', 'whiteAlpha.200')}
                    p={3}
                    mb={6}
                    align="center"
                >
                    {t('index.greetings')}
                </Box>
                <Box display={{ md: 'flex' }}>
                    <Box flexGrow={1}>
                        <Heading as="h2" variant="page-title">
                            St&eacute;phane Gelibert
                        </Heading>
                        <p>{t('index.dev_eng_pho')}</p>
                    </Box>
                    <Box
                        flexShrink={0}
                        mt={{ base: 4, md: 0 }}
                        ml={{ md: 6 }}
                        align="center"
                    >
                        <Image
                            borderColor="whiteAlpha.800"
                            borderWidth={2}
                            borderStyle="solid"
                            maxWidth="100px"
                            display="inline-block"
                            borderRadius="full"
                            src="/images/stephane.png"
                            alt="Profile Image"
                        />
                    </Box>
                </Box>

                <Section delay={0.1}>
                    <Heading as="h3" variant="section-title">
                        {t('index.about.title')}
                    </Heading>
                    <Paragraph>
                        <Trans
                            t={t}
                            i18nKey="index.about.work"
                            components={ABOUT_LINKS}
                        />
                    </Paragraph>
                    <Paragraph>{t('index.about.interests')}</Paragraph>
                    <Paragraph>
                        <Trans
                            t={t}
                            i18nKey="index.about.contact"
                            components={ABOUT_LINKS}
                        />
                    </Paragraph>
                    <Box align="center" my={4}>
                        <Button
                            as={NextLink}
                            href="/projects"
                            rightIcon={<ChevronRightIcon />}
                            colorScheme="teal"
                        >
                            {t('index.about.projects')}
                        </Button>
                    </Box>
                </Section>

                <Section delay={0.3}>
                    <Heading as="h3" variant="section-title">
                        {t('index.experience.title')}
                    </Heading>
                    <List spacing={6}>
                        <ListItem>
                            <BioYear>Amazon Web Services</BioYear>
                            <Badge>2024 - {t('index.present')}</Badge>
                            <br />
                            {t('index.experience.aws_codebuild_1')}
                            <Link
                                target="_blank"
                                rel="nofollow noopener noreferrer"
                                href="https://aws.amazon.com/codebuild/"
                            >
                                AWS CodeBuild
                            </Link>
                            {t('index.experience.aws_codebuild_2')}
                            <br />
                            {t('index.experience.aws_mde')}
                        </ListItem>
                        <ListItem>
                            <BioYear>Criteo</BioYear>
                            <Badge>2024</Badge>
                            <br />
                            {t('index.experience.criteo')}
                        </ListItem>
                        <ListItem>
                            <BioYear>Odin Vision</BioYear>
                            <Badge>2022</Badge>
                            <br />
                            {t('index.experience.odin_vision')}
                        </ListItem>
                    </List>
                </Section>

                <Section delay={0.3}>
                    <Heading as="h3" variant="section-title">
                        {t('index.skills.title')}
                    </Heading>
                    <List>
                        <ListItem>
                            <BioYear>
                                {t('index.skills.programming_languages')}
                            </BioYear>
                            Golang, C, C++, Java, C#, Python,
                            JavaScript/TypeScript
                        </ListItem>
                        <ListItem>
                            <BioYear>{t('index.skills.tools')}</BioYear>
                            AWS EC2, ECS, S3, DynamoDB, CloudFormation,
                            CloudWatch, CDK; Kubernetes, Docker, VMware ESXi,
                            Ansible, NixOS
                        </ListItem>
                        <ListItem>
                            <BioYear>{t('index.skills.ai.title')}</BioYear>
                            {t('index.skills.ai.content')}
                        </ListItem>
                        <ListItem>
                            <BioYear>
                                {t('index.skills.languages.title')}
                            </BioYear>
                            {t('index.skills.languages.content')}
                        </ListItem>
                        <ListItem>
                            <BioYear>Certifications</BioYear>
                            {t('index.skills.driving_license')}
                        </ListItem>
                    </List>
                </Section>

                <Section delay={0.3}>
                    <Heading as="h3" variant="section-title">
                        {t('index.side.title')}
                    </Heading>
                    <List>
                        <ListItem>
                            <BioYear>
                                <Badge>Hackathon</Badge> GottaGoHack #4
                            </BioYear>
                            {t('index.side.ggh4')}
                            <Link as={NextLink} href="/projects/vitalitypaw">
                                {t('index.side.this_link')}
                            </Link>
                            .
                        </ListItem>
                        <ListItem>
                            <BioYear>
                                <Badge>CTF</Badge> 404CTF #2
                            </BioYear>
                            {t('index.side.404ctf')}
                        </ListItem>
                        <ListItem>
                            <BioYear>
                                <Badge>Hackathon</Badge> WaveGame
                            </BioYear>
                            {t('index.side.wave_game')}
                        </ListItem>
                        <ListItem>
                            <BioYear>
                                <Badge>Hackathon</Badge> Meta Global Hackathon
                            </BioYear>
                            {t('index.side.meta')}
                        </ListItem>
                        <ListItem>
                            <BioYear>
                                <Badge>Hackathon</Badge> GottaGoHack #3
                            </BioYear>
                            {t('index.side.ggh3')}
                            <Link as={NextLink} href="/projects/asclepios">
                                {t('index.side.this_link')}
                            </Link>
                            .
                        </ListItem>
                    </List>
                </Section>

                <Section delay={0.2}>
                    <Heading as="h3" variant="section-title">
                        Bio
                    </Heading>
                    <BioSection>
                        <BioYear>2024 - {t('index.present')}</BioYear>
                        {t('index.bio.aws')}
                    </BioSection>
                    <BioSection>
                        <BioYear>2024</BioYear>
                        {t('index.bio.criteo')}
                    </BioSection>
                    <BioSection>
                        <BioYear>2022</BioYear>
                        {t('index.bio.odin')}
                    </BioSection>
                    <BioSection>
                        <BioYear>2018 - 2024</BioYear>
                        {t('index.bio.epita')}
                    </BioSection>
                    <BioSection>
                        <BioYear>2018</BioYear>
                        {t('index.bio.bac')}
                    </BioSection>
                    <BioSection>
                        <BioYear>2000</BioYear>
                        {t('index.bio.born')}
                    </BioSection>
                </Section>

                <Section>
                    <Heading as="h3" variant="section-title">
                        {t('index.love.title')}♥
                    </Heading>
                    <List spacing={6}>
                        <ListItem>
                            <Paragraph>
                                <BioYear>Taekwon-Do</BioYear>
                                {t('index.love.taekwondo')}
                            </Paragraph>
                        </ListItem>
                        <ListItem>
                            <Paragraph>
                                <BioYear>
                                    <Link
                                        href="https://www.instagram.com/shinysarc"
                                        target="_blank"
                                    >
                                        {t('index.love.photography_title')}
                                    </Link>
                                </BioYear>
                                {t('index.love.photography')}
                                <Link
                                    href="https://ephemere.photo/"
                                    target="_blank"
                                >
                                    Ephemere
                                </Link>
                                .
                            </Paragraph>
                        </ListItem>
                        <ListItem>
                            <Paragraph>
                                <BioYear>{t('index.love.music_title')}</BioYear>
                                {t('index.love.music')}
                            </Paragraph>
                        </ListItem>
                    </List>
                </Section>

                <Section delay={0.3}>
                    <Heading as="h3" variant="section-title">
                        {t('index.contact')}
                    </Heading>
                    <List>
                        <ListItem>
                            <Button
                                as="a"
                                href="https://linkedin.com/in/stephane-gelibert"
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="ghost"
                                colorScheme="teal"
                                leftIcon={<Icon as={IoLogoLinkedin} />}
                            >
                                {' '}
                                @stephane-gelibert
                            </Button>
                        </ListItem>
                        <ListItem>
                            <Button
                                as="a"
                                href="https://github.com/shinysarc"
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="ghost"
                                colorScheme="teal"
                                leftIcon={<Icon as={IoLogoGithub} />}
                            >
                                {' '}
                                @shinysarc
                            </Button>
                        </ListItem>
                        <ListItem>
                            <Button
                                as="a"
                                href="https://www.instagram.com/shinysarc"
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="ghost"
                                colorScheme="teal"
                                leftIcon={<Icon as={IoLogoInstagram} />}
                            >
                                {' '}
                                @shinysarc
                            </Button>
                        </ListItem>
                        <ListItem>
                            <Button
                                as="a"
                                href="mailto:contact@stephanegelibert.com"
                                variant="ghost"
                                colorScheme="teal"
                                leftIcon={<Icon as={IoMail} />}
                            >
                                {' '}
                                contact@stephanegelibert.com
                            </Button>
                        </ListItem>
                    </List>
                </Section>
            </Container>
        </Layout>
    )
}

export { getTranslatedServerSideProps as getServerSideProps } from '../lib/page-props'

export default Page
