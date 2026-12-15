'use client';

import Link from "next/link";
import Form from "next/form";
import { usePathname } from "next/navigation";

export function Header() {
    const pathName = usePathname();
    return (
        <header>
            <Link href="/" className={pathName === '/' ? 'active' : ''}>Home</Link>
            <Link href="/posts" className={pathName === '/posts' ? 'active' : ''}>Posts</Link>
            <Form action="/posts">
                <input type="search" name="criteria" placeholder="Search" 
                    aria-label="Search blog posts" />
            </Form>
        </header>
    );
}