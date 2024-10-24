"use client"

import { useState, useEffect } from "react"

import { SettingModal } from "@/components/modals/settings-modal"
import { COverImageModal } from "@/components/modals/cover-image-modal"

export const ModalProvider = () => {

    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
    }, [])

    if (!isMounted) {
        return null
    }

    return (
        <>
            <SettingModal />
            <COverImageModal />
        </>
    )
}