import { ColorModeScript } from '@chakra-ui/react'
import { Html, Head, Main, NextScript } from 'next/document'
import theme from '../lib/theme'

const Document = () => (
    <Html>
        <Head />
        <body>
            <ColorModeScript
                type="cookie"
                initialColorMode={theme.config.initialColorMode}
            />
            <Main />
            <NextScript />
        </body>
    </Html>
)

export default Document
