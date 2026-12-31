import { forwardRef } from 'react'
import Logo from './logo'
import NextLink from 'next/link'
import {
    Container,
    Box,
    Link,
    Stack,
    Heading,
    Flex,
    Menu,
    MenuItem,
    MenuList,
    MenuButton,
    IconButton,
    useColorModeValue
} from '@chakra-ui/react'
import { HamburgerIcon } from '@chakra-ui/icons'
import ThemeToggleButton from './theme-toggle-button'
import LanguageToggleButton from './language-toggle-button'
import { IoLogoGithub } from 'react-icons/io5'
import { useTranslation } from 'next-i18next'

const LinkItem = ({ href, path, target, children, ...props }) => {
    const active = path === href
    const inactiveColor = useColorModeValue('gray.800', 'whiteAlpha.900')
    return (
        <Link
            as={NextLink}
            href={href}
            scroll={false}
            p={2}
            bg={active ? 'glassTeal' : undefined}
            color={active ? '#202023' : inactiveColor}
            target={target}
            {...props}
        >
            {children}
        </Link>
    )
}

const MenuLink = forwardRef((props, ref) => (
    <Link ref={ref} as={NextLink} {...props} />
))
MenuLink.displayName = 'MenuLink'

const Navbar = ({ path }) => {
    const { t } = useTranslation('common')

    return (
        <Box
            position="fixed"
            as="nav"
            w="100%"
            bg={useColorModeValue('#ffffff40', '#20202380')}
            css={{ backdropFilter: 'blur(6px)' }}
            zIndex={1}
            sx={{ '@media print': { display: 'none' } }}
        >
            <Container
                display="flex"
                p={2}
                maxW="container.md"
                wrap="wrap"
                align="center"
                justify="space-between"
            >
                <Flex align="center" mr={5}>
                    <Heading as="h1" size="lg" letterSpacing={'tighter'}>
                        <Logo />
                    </Heading>
                </Flex>

                <Stack
                    direction={{ base: 'column', md: 'row' }}
                    display={{ base: 'none', md: 'flex' }}
                    width={{ base: 'full', md: 'auto' }}
                    alignItems="center"
                    flexGrow={1}
                    mt={{ base: 4, md: 0 }}
                >
                    <LinkItem href="/projects" path={path}>
                        {t('navbar.projects')}
                    </LinkItem>
                    <LinkItem href="/resume" path={path}>
                        {t('navbar.resume')}
                    </LinkItem>
                    <LinkItem
                        href="https://photo.stephanegelibert.com/"
                        path={path}
                    >
                        Photo
                    </LinkItem>
                    <LinkItem
                        target="_blank"
                        href="https://github.com/shinysarc/homepage"
                        path={path}
                        display="inline-flex"
                        alignItems="center"
                        style={{ gap: 4 }}
                        pl={2}
                    >
                        <IoLogoGithub />
                        Source
                    </LinkItem>
                </Stack>

                <Box flex={1} align="right">
                    <LanguageToggleButton />
                    <ThemeToggleButton />

                    <Box ml={2} display={{ base: 'inline-block', md: 'none' }}>
                        <Menu>
                            <MenuButton
                                as={IconButton}
                                icon={<HamburgerIcon />}
                                variant="outline"
                                aria-label="Options"
                            />
                            <MenuList>
                                <MenuItem as={MenuLink} href="/">
                                    {t('index.about.title')}
                                </MenuItem>
                                <MenuItem as={MenuLink} href="/projects">
                                    {t('navbar.projects')}
                                </MenuItem>
                                <MenuItem as={MenuLink} href="/resume">
                                    {t('navbar.resume')}
                                </MenuItem>
                                <MenuItem
                                    as={MenuLink}
                                    href="https://photo.stephanegelibert.com/"
                                >
                                    Photo
                                </MenuItem>
                                <MenuItem
                                    as={MenuLink}
                                    href="https://github.com/shinysarc/homepage"
                                >
                                    Source
                                </MenuItem>
                            </MenuList>
                        </Menu>
                    </Box>
                </Box>
            </Container>
        </Box>
    )
}

export default Navbar
