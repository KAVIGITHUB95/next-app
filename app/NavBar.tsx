"use client";
import { useSession } from 'next-auth/react';
import Link from 'next/link'
import React from 'react'

const NavBar = () => {

  const { status, data: session } = useSession();

  return (

    <div className="flex bg-slate-800 p-3 space-x-3">
      <Link href="/" className="mr-5">Next.js</Link>
      {status === "loading" && <div>Loading...</div>}
      {status === "authenticated" && 
      <div>
        
        
        
        {session.user!.name}
        
        <Link href="/api/auth/signout" className="ml-3">Sign Out</Link>
        </div>}
      {status === "unauthenticated" && <Link href="/api/auth/signin">Login</Link>}

    </div>

  )
}


export default NavBar;