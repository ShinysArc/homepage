import { Container, Badge, Link, List, ListItem } from '@chakra-ui/react'
import { Title, Meta, ProjectImage } from '../../components/project'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'
import jws1 from '../../public/images/projects/jws_01.png'
import jws2 from '../../public/images/projects/jws_02.png'
import jws3 from '../../public/images/projects/jws_03.png'
import jws4 from '../../public/images/projects/jws_04.png'
import { useTranslation } from 'next-i18next'

const Project = () => {
    const { t } = useTranslation('common')
    return (
        <Layout title="JWS">
            <Container>
                <Title>
                    Java Web Service <Badge>2022</Badge>
                </Title>
                <P>{t('jws')}</P>
                <List ml={4} my={4}>
                    <ListItem>
                        <Meta>Tags</Meta>
                        <span>
                            <Link
                                href="https://en.wikipedia.org/wiki/Java_(programming_language)"
                                target="_blank"
                            >
                                Java
                            </Link>
                            ,{' '}
                            <Link
                                href="https://en.wikipedia.org/wiki/Quarkus"
                                target="_blank"
                            >
                                Quarkus
                            </Link>
                            ,{' '}
                            <Link
                                href="https://en.wikipedia.org/wiki/Hibernate_(framework)"
                                target="_blank"
                            >
                                Hibernate
                            </Link>
                        </span>
                    </ListItem>
                </List>

                <ProjectImage src={jws1} alt="JWS" />
                <ProjectImage src={jws2} alt="JWS" />
                <ProjectImage src={jws3} alt="JWS" />
                <ProjectImage src={jws4} alt="JWS" />
            </Container>
        </Layout>
    )
}

export { getTranslatedStaticProps as getStaticProps } from '../../lib/page-props'

export default Project
