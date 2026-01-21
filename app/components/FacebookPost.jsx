"use client"

import { useEffect, useState } from "react"
import { FacebookEmbed } from "react-social-media-embed"

const FacebookPost = ({url, width}) => {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null // prevents SSR mismatch

    return (
        <div className="flex justify-center">
        <FacebookEmbed
            url={url} // <-- Replace with your reel link
            width={width || "100%"} // you can adjust width
        />
        </div>
    )
}

export default FacebookPost;