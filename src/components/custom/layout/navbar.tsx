'use client';

import HomeDocIcon from '@/assets/HomeDoc_Dhaka_Logo.svg';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/hooks/use-auth';
import { Heart, LogOut, Menu, Stethoscope, User, UserPlus } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function Navbar() {
  const { user, signOut } = useAuth();
  return (
    <nav className="border-b bg-white/75 backdrop-blur-lg fixed w-full z-10">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image src={HomeDocIcon} alt="homedocicon" width="40" />
            <span className="text-xl font-bold text-gray-900">
              Home Doc Dhaka
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            <Link
              href="/find-doctor"
              className="text-gray-600 hover:text-gray-900"
            >
              Find Doctor
            </Link>
            {/* <Link
              href="/services"
              className="text-gray-600 hover:text-gray-900"
            >
              Services
            </Link> */}
            <Link href="/about" className="text-gray-600 hover:text-gray-900">
              About
            </Link>
            <div className="flex items-center space-x-2">
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost">
                      <User className="mr-2 h-4 w-4" />
                      {user.name}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem
                      onClick={() => signOut()}
                      className="cursor-pointer"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <>
                  <Link href="/sign-in">
                    <Button variant="ghost">Sign In</Button>
                  </Link>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button>
                        <UserPlus className="mr-2 h-4 w-4" />
                        Sign Up
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <Link href="/sign-up">
                        <DropdownMenuItem className="cursor-pointer">
                          <Heart className="mr-2 h-4 w-4" />
                          Sign up as Patient
                        </DropdownMenuItem>
                      </Link>
                      <Link href="/doctor-sign-up">
                        <DropdownMenuItem className="cursor-pointer">
                          <Stethoscope className="mr-2 h-4 w-4" />
                          Sign up as Doctor
                        </DropdownMenuItem>
                      </Link>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              )}
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <Link href="/find-doctor">
                  <DropdownMenuItem>Find Doctor</DropdownMenuItem>
                </Link>
                {/* <DropdownMenuItem>Services</DropdownMenuItem> */}
                <Link href="/about">
                  <DropdownMenuItem>About</DropdownMenuItem>
                </Link>
                {user ? (
                  <DropdownMenuItem onClick={() => signOut()}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                ) : (
                  <>
                    <Link href="/sign-in">
                      <DropdownMenuItem>Sign In</DropdownMenuItem>
                    </Link>
                    <Link href="/sign-up">
                      <DropdownMenuItem>
                        <Heart className="mr-2 h-4 w-4" />
                        Sign up as Patient
                      </DropdownMenuItem>
                    </Link>
                    <Link href="/doctor-sign-up">
                      <DropdownMenuItem>
                        <Stethoscope className="mr-2 h-4 w-4" />
                        Sign up as Doctor
                      </DropdownMenuItem>
                    </Link>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}
