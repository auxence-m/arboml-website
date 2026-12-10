"use client"

import {useEffect, useState} from "react";
import {Button} from "@headlessui/react";
import {ArrowUp} from "lucide-react";

export default function ScrollToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setVisible(true);
            } else {
                setVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);

        return () => {
            window.removeEventListener("scroll", toggleVisibility);
        }
    }, []);

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }

    if (!visible) {
        return null
    }

    return (
        <Button onClick={scrollToTop} className="fixed bottom-8 right-8 z-50 size-12 flex items-center justify-center rounded-full
                bg-secondary-fixed text-on-secondary-fixed font-semibold shadow-lg cursor-pointer hover:ring-4 hover:ring-secondary
                hover:scale-105 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
            <ArrowUp strokeWidth={2} size={20} />
        </Button>
    );
}