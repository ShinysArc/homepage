import puppeteer from 'puppeteer'

const CACHE_TTL = 60 * 60 * 1000

const PDF_STYLES = `
    nav,
    article a[href^="/api/download"] {
        display: none !important;
    }

    article {
        margin-top: -65px !important;
        margin-left: -15px !important;
    }
`

const cache = new Map()

const renderResume = async (port, theme) => {
    const browser = await puppeteer.launch({
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-gpu',
            '--no-zygote'
        ]
    })

    try {
        const page = await browser.newPage()
        await page.emulateMediaFeatures([
            { name: 'prefers-color-scheme', value: theme }
        ])

        const response = await page.goto(`http://localhost:${port}/resume`, {
            waitUntil: 'networkidle2'
        })
        if (!response.ok()) {
            throw new Error(`Resume page returned ${response.status()}`)
        }

        await page.addStyleTag({ content: PDF_STYLES })

        const pdf = await page.pdf({
            format: 'A4',
            printBackground: true,
            pageRanges: '1'
        })
        return Buffer.from(pdf)
    } finally {
        await browser.close()
    }
}

const getResume = (port, theme) => {
    if (process.env.NODE_ENV !== 'production') {
        return renderResume(port, theme)
    }

    const cached = cache.get(theme)
    if (cached && cached.expiresAt > Date.now()) {
        return cached.pdf
    }

    const pdf = renderResume(port, theme)
    cache.set(theme, { pdf, expiresAt: Date.now() + CACHE_TTL })
    pdf.catch(() => cache.delete(theme))
    return pdf
}

const download = async (req, res) => {
    const theme = req.query.theme === 'dark' ? 'dark' : 'light'

    try {
        const pdf = await getResume(req.socket.localPort, theme)
        res.setHeader('Content-Type', 'application/pdf')
        res.setHeader(
            'Content-Disposition',
            'attachment; filename="resume.pdf"'
        )
        res.send(pdf)
    } catch (error) {
        console.error('Failed to generate the resume PDF', error)
        res.status(500).send('Failed to generate the resume PDF')
    }
}

export default download
