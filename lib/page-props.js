import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import nextI18NextConfig from '../next-i18next.config'

const COLOR_MODE_COOKIE = /(?:^|;\s*)(chakra-ui-color-mode=(?:light|dark))/

const getTranslations = locale =>
    serverSideTranslations(locale, ['common'], nextI18NextConfig)

export const getTranslatedStaticProps = async ({ locale }) => ({
    props: await getTranslations(locale)
})

export const getTranslatedServerSideProps = async ({ locale, req }) => ({
    props: {
        ...(await getTranslations(locale)),
        cookies: req.headers.cookie?.match(COLOR_MODE_COOKIE)?.[1] ?? ''
    }
})
