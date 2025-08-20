// import React from 'react'
import Link from "next/link";
import Image from "next/image";

import { auth, signIn, signOut } from "@/auth";

const Navbar = async () => {
  const session = await auth();
  return (
    <div className="">
      <header className="px-5 py-3 bg-[#0a2034] shadow-sm font-work-sans">
        <nav className="flex justify-between items-center">
          <Link href="/">
            <Image
              src="/logo.png"
              alt={"logo_image"}
              width={200}
              height={60}
              className="cursor-pointer"
            />
          </Link>
          <div className="flex gap-4 px-4">
            {session && session?.user ? (
              <>
                <Link href="/startup/create">
                  <span className="cursor-pointer hover:text-">Create</span>
                </Link>
                <form
                  action={async () => {
                    "use server";
                    await signOut({ redirectTo: "/" });
                  }}
                >
                  <button type="submit">
                    <span className="cursor-pointer">Logout</span>
                  </button>
                </form>

                <Link href={`/user/${session?.user?.email}`}>
                  <span>{session?.user?.name}</span>
                </Link>
              </>
            ) : (
              <form
                action={async () => {
                  "use server";
                  await signIn("github");
                }}
              >
                <button type="submit" className="cursor-pointer">Login</button>
              </form>
            )}
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Navbar;
