import '@fontsource/m-plus-rounded-1c/latin-300.css'
import '@fontsource/m-plus-rounded-1c/latin-700.css'
import Layout from '../components/layouts/main'
import Chakra from '../components/chakra'
import nextI18NextConfig from '../next-i18next.config'
import { AnimatePresence } from 'framer-motion'
import { appWithTranslation } from 'next-i18next'

if (typeof window !== 'undefined') {
    window.history.scrollRestoration = 'manual'
}

const scrollToTop = () => window.scrollTo({ top: 0 })

const Website = ({ Component, pageProps, router }) => (
    <Chakra cookies={pageProps.cookies}>
        <Layout router={router}>
            <AnimatePresence exitBeforeEnter onExitComplete={scrollToTop}>
                <Component {...pageProps} key={router.route} />
            </AnimatePresence>
        </Layout>
    </Chakra>
)

export default appWithTranslation(Website, nextI18NextConfig)
