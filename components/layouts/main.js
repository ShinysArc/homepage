import Head from 'next/head'
import NavBar from '../navbar'
import { Box, Container } from '@chakra-ui/react'
import Footer from '../footer'

const Main = ({ children, router }) => {
    return (
        <Box as="main" pb={8} sx={{ '@media print': { padding: 0 } }}>
            <Head>
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
                <meta
                    name="description"
                    content="Stephane Gelibert, Software Engineer at AWS specializing in DevOps and cloud."
                />
                <meta name="author" content="Stephane Gelibert" />
                <meta name="author" content="ShinysArc" />
                <link rel="icon" href="/favicon.png" type="image/png" />
                <meta
                    key="twitter:title"
                    name="twitter:title"
                    content="Stephane Gelibert"
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@ShinysArc" />
                <meta name="twitter:creator" content="@ShinysArc" />
                <meta
                    name="twitter:description"
                    content="Stephane Gelibert, Software Engineer at AWS specializing in DevOps and cloud."
                />
                <meta
                    name="twitter:image"
                    content="https://stephanegelibert.com/card.png"
                />
                <meta property="og:site_name" content="Stephane Gelibert" />
                <meta
                    key="og:title"
                    property="og:title"
                    content="Stephane Gelibert"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:image"
                    content="https://stephanegelibert.com/card.png"
                />
                <title>Stephane Gelibert</title>
            </Head>

            <NavBar path={router.asPath} />

            <Container
                maxW="container.md"
                pt={14}
                sx={{ '@media print': { maxWidth: 'full', padding: 0 } }}
            >
                {children}
                <Footer />
            </Container>
        </Box>
    )
}

export default Main
