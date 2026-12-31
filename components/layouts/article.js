import { motion } from 'framer-motion'
import Head from 'next/head'

const variants = {
    hidden: { opacity: 0, y: 20 },
    enter: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 }
}

const Layout = ({ children, title }) => {
    const fullTitle = `${title} - Stephane Gelibert`
    return (
        <motion.article
            initial="hidden"
            animate="enter"
            exit="exit"
            variants={variants}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            style={{ position: 'relative' }}
        >
            {title && (
                <Head>
                    <title>{fullTitle}</title>
                    <meta
                        key="twitter:title"
                        name="twitter:title"
                        content={fullTitle}
                    />
                    <meta
                        key="og:title"
                        property="og:title"
                        content={fullTitle}
                    />
                </Head>
            )}
            {children}
        </motion.article>
    )
}

export default Layout
