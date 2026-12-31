import { AnimatePresence, motion } from 'framer-motion'
import { IconButton, useColorMode } from '@chakra-ui/react'
import { SunIcon, MoonIcon } from '@chakra-ui/icons'

const ThemeToggleButton = () => {
    const { colorMode, toggleColorMode } = useColorMode()
    const isDark = colorMode === 'dark'

    return (
        <AnimatePresence exitBeforeEnter initial={false}>
            <motion.div
                style={{ display: 'inline-block' }}
                key={colorMode}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ duration: 0.2 }}
            >
                <IconButton
                    aria-label="Toggle theme"
                    colorScheme={isDark ? 'orange' : 'purple'}
                    icon={isDark ? <SunIcon /> : <MoonIcon />}
                    onClick={toggleColorMode}
                />
            </motion.div>
        </AnimatePresence>
    )
}

export default ThemeToggleButton
