import { useState } from 'react'
import {
    ChakraProvider,
    cookieStorageManager,
    cookieStorageManagerSSR
} from '@chakra-ui/react'
import theme from '../lib/theme'

export default function Chakra({ cookies, children }) {
    const [colorModeManager] = useState(() =>
        cookies ? cookieStorageManagerSSR(cookies) : cookieStorageManager
    )

    return (
        <ChakraProvider theme={theme} colorModeManager={colorModeManager}>
            {children}
        </ChakraProvider>
    )
}
