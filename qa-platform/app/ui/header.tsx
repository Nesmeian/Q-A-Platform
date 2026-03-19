'use client '

import Image from "next/image";
import { Stack } from "@mui/material";
import Link from "next/link";
import { Navigation } from "./navigation";
import { Avatar } from "./Avatar";

export const Header = () => {
    return (
        <Stack direction="row" spacing={2} className="p-4 bg-blue-500 items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
                 <Image src="/logo.png" alt="Logo" width={40} height={40} className="border border-white rounded-full" />
                <span className="text-xl font-bold">Q&A Platform</span>
            </Link>    
             <Navigation/>
             <Avatar/>       
        </Stack>
    );
}