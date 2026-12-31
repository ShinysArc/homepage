import { useId } from 'react'
import { chakra } from '@chakra-ui/react'

const Flag = ({ locale, ...props }) => {
    const clip = useId()

    return (
        <chakra.svg
            viewBox="0 0 60 40"
            borderRadius="2px"
            boxShadow="0 0 0 1px rgba(0, 0, 0, 0.15)"
            aria-hidden
            {...props}
        >
            {locale === 'fr' ? (
                <>
                    <path fill="#000091" d="M0 0h20v40H0z" />
                    <path fill="#fff" d="M20 0h20v40H20z" />
                    <path fill="#e1000f" d="M40 0h20v40H40z" />
                </>
            ) : (
                <>
                    <clipPath id={clip}>
                        <path d="M30 20h30v20zv20H0zH0V0zV0h30z" />
                    </clipPath>
                    <path fill="#012169" d="M0 0h60v40H0z" />
                    <path
                        stroke="#fff"
                        strokeWidth="8"
                        d="M0 0l60 40M60 0L0 40"
                    />
                    <path
                        stroke="#c8102e"
                        strokeWidth="5"
                        clipPath={`url(#${clip})`}
                        d="M0 0l60 40M60 0L0 40"
                    />
                    <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
                    <path
                        stroke="#c8102e"
                        strokeWidth="8"
                        d="M30 0v40M0 20h60"
                    />
                </>
            )}
        </chakra.svg>
    )
}

export default Flag
