import Image from 'next/image'
import { useRouter } from 'next/router'
import { AnimatePresence, motion } from 'framer-motion'
import { IconButton } from '@chakra-ui/react'

const LanguageToggleButton = () => {
    const router = useRouter()
    const nextLocale = router.locale === 'en' ? 'fr' : 'en'

    const handleLanguageToggle = () => {
        const { pathname, asPath, query } = router
        document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; samesite=lax`
        router.push({ pathname, query }, asPath, {
            locale: nextLocale,
            scroll: false
        })
    }

    return (
        <AnimatePresence exitBeforeEnter initial={false}>
            <motion.div
                style={{ display: 'inline-block' }}
                key={nextLocale}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ duration: 0.2 }}
            >
                <IconButton
                    aria-label={
                        nextLocale === 'fr'
                            ? 'Passer en français'
                            : 'Switch to English'
                    }
                    colorScheme="white"
                    icon={
                        <Image
                            src={`/images/icons/${nextLocale}.png`}
                            width={25}
                            height={25}
                            alt=""
                            unoptimized
                        />
                    }
                    onClick={handleLanguageToggle}
                />
            </motion.div>
        </AnimatePresence>
    )
}

export default LanguageToggleButton
