import React from "react"

const TopBackground = () => {
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[900px] overflow-hidden">
            <div className="portfolio-grid absolute inset-0" />
            <div className="absolute -top-56 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(38,112,204,0.24),transparent_68%)]" />
            <div className="absolute right-[8%] top-44 h-72 w-72 rounded-full bg-[radial-gradient(ellipse,rgba(81,173,244,0.17),transparent_70%)] blur-2xl" />
        </div>
    )
}

export default TopBackground;