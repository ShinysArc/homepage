import NextLink from 'next/link'
import {
    Box,
    Heading,
    Text,
    Container,
    Divider,
    Button
} from '@chakra-ui/react'
import { useTranslation } from 'next-i18next'

const NotFound = () => {
    const { t } = useTranslation('common')
    return (
        <Container>
            <Heading as="h1">Oops!</Heading>
            <Text>{t('404')}</Text>
            <Divider my={6} />

            <Box my={6} align="center">
                <Button as={NextLink} href="/" colorScheme="teal">
                    {t('main_page')}
                </Button>
            </Box>
        </Container>
    )
}

export { getTranslatedStaticProps as getStaticProps } from '../lib/page-props'

export default NotFound
