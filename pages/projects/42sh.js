import { Container, Badge, Link, List, ListItem } from '@chakra-ui/react'
import { Title, Meta, ProjectVideo } from '../../components/project'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'
import { useTranslation } from 'next-i18next'

const Project = () => {
    const { t } = useTranslation('common')
    return (
        <Layout title="42sh">
            <Container>
                <Title>
                    42sh <Badge>2021</Badge>
                </Title>

                <ProjectVideo
                    src="/videos/42sh.mp4"
                    label="42sh"
                    width={640}
                    height={360}
                />

                <P>{t('42sh')}</P>
                <List ml={4} my={4}>
                    <ListItem>
                        <Meta>Tags</Meta>
                        <span>
                            <Link
                                href="https://en.wikipedia.org/wiki/C_(programming_language)"
                                target="_blank"
                            >
                                C99 Standard
                            </Link>
                            ,{' '}
                            <Link
                                href="https://en.wikipedia.org/wiki/Meson_(software)"
                                target="_blank"
                            >
                                Meson build system
                            </Link>
                            ,{' '}
                            <Link
                                href="https://en.wikipedia.org/wiki/Unix_shell"
                                target="_blank"
                            >
                                Shell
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
