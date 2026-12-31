import { useEffect, useRef } from 'react'
import NextLink from 'next/link'
import NextImage from 'next/image'
import { Heading, Box, Link, Badge } from '@chakra-ui/react'
import { ChevronRightIcon } from '@chakra-ui/icons'
import { useTranslation } from 'next-i18next'

export const Title = ({ children }) => {
    const { t } = useTranslation('common')
    return (
        <Box>
            <Link as={NextLink} href="/projects">
                {t('projects.title')}
            </Link>
            <span>
                &nbsp;
                <ChevronRightIcon />
                &nbsp;
            </span>
            <Heading display="inline-block" as="h3" fontSize={20} mb={4}>
                {children}
            </Heading>
        </Box>
    )
}

export const ProjectImage = ({ src, alt }) => (
    <Box borderRadius="lg" overflow="hidden" mb={4}>
        <NextImage
            src={src}
            alt={alt}
            placeholder="blur"
            sizes="(min-width: 640px) 600px, 100vw"
            style={{ width: '100%', height: 'auto' }}
        />
    </Box>
)

export const ProjectVideo = ({ src, label, width, height }) => {
    const ref = useRef(null)

    useEffect(() => {
        ref.current.muted = true
        ref.current.play().catch(() => {})
    }, [])

    return (
        <Box borderRadius="lg" overflow="hidden" mb={4}>
            <video
                ref={ref}
                src={src}
                aria-label={label}
                width={width}
                height={height}
                style={{ width: '100%', height: 'auto' }}
                autoPlay
                loop
                muted
                playsInline
            />
        </Box>
    )
}

export const Meta = ({ children }) => (
    <Badge colorScheme="green" mr={2}>
        {children}
    </Badge>
)
