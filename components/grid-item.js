import NextLink from 'next/link'
import Image from 'next/image'
import { Box, Text, LinkBox, LinkOverlay } from '@chakra-ui/react'

export const WorkGridItem = ({ children, id, title, thumbnail }) => (
    <LinkBox w="100%" align="center">
        <Box borderRadius="12px" overflow="hidden">
            <Image
                src={thumbnail}
                alt={title}
                placeholder="blur"
                sizes="(min-width: 768px) 300px, 100vw"
            />
        </Box>
        <LinkOverlay as={NextLink} href={`/projects/${id}`}>
            <Text as="span" display="block" mt={2} fontSize={20}>
                {title}
            </Text>
        </LinkOverlay>
        <Text fontSize={14}>{children}</Text>
    </LinkBox>
)
