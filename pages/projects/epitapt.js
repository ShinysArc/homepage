import { Container, Badge, Link, List, ListItem } from '@chakra-ui/react'
import { Title, Meta, ProjectImage } from '../../components/project'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'
import dashboard from '../../public/images/projects/epitapt_dashboard.png'
import { useTranslation } from 'next-i18next'

const Project = () => {
    const { t } = useTranslation('common')
    return (
        <Layout title="EpitAPT">
            <Container>
                <Title>
                    EpitAPT <Badge>2024</Badge>
                </Title>

                <ProjectImage src={dashboard} alt="dashboard" />

                <P>{t('epitapt')}</P>
                <List ml={4} my={4}>
                    <ListItem>
                        <Meta>Tags</Meta>
                        <span>
                            <Link
                                href="https://en.wikipedia.org/wiki/C++_(programming_language)"
                                target="_blank"
                            >
                                C++
                            </Link>
                            ,{' '}
                            <Link
                                href="https://en.wikipedia.org/wiki/Django_(web_framework)"
                                target="_blank"
                            >
                                Django
                            </Link>
                        </span>
                    </ListItem>
                </List>
            </Container>
        </Layout>
    )
}

export { getTranslatedStaticProps as getStaticProps } from '../../lib/page-props'

export default Project
