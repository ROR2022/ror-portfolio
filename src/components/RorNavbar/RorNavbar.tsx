"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { dataLinks } from "@/assets/dataLinks";
import { FaGithub, FaLinkedin, FaFileAlt, FaHackerrank } from "react-icons/fa";

const objIcons: any = {
  github: <FaGithub />,
  linkedin: <FaLinkedin />,
  cv: <FaFileAlt />,
  hackerrank: <FaHackerrank />,
};

const navigationInit = [
  { name: "Experience", href: "/#experience", current: false },
  { name: "Problem Solution", href: "/solution", current: false },
  { name: "Projects", href: "/projects", current: false },
  { name: "Certifications", href: "/certs", current: false },
];

function classNames(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}

const RorNavbar = () => {
  const [navigation, setNavigation] = useState(navigationInit);

  const handleNavigation = (name: string) => {
    const newNavigation = navigation.map((item) => {
      if (item.name === name) {
        item.current = true;
      } else {
        item.current = false;
      }
      return item;
    });
    setNavigation(newNavigation);
  };

  const handleClearNavigation = () => {
    const newNavigation = navigation.map((item) => {
      item.current = false;
      return item;
    });
    setNavigation(newNavigation);
  };

  return (
    <Disclosure
      as="nav"
      className="sticky top-0 z-50 bg-zinc-950/70 backdrop-blur-lg border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            {/* Mobile menu button*/}
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-zinc-400 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Open main menu</span>
              <Bars3Icon
                aria-hidden="true"
                className="block h-6 w-6 group-data-[open]:hidden"
              />
              <XMarkIcon
                aria-hidden="true"
                className="hidden h-6 w-6 group-data-[open]:block"
              />
            </DisclosureButton>
          </div>
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
          <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">
                {navigation.map((item) => (
                  <Link
                    onClick={() => handleNavigation(item.name)}
                    key={item.name}
                    href={item.href}
                    aria-current={item.current ? "page" : undefined}
                    className={classNames(
                      item.current
                        ? "bg-white/10 text-white"
                        : "text-zinc-400 hover:bg-white/5 hover:text-white",
                      "rounded-md px-3 py-2 text-sm font-medium transition-colors"
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
            <div className="flex flex-shrink-0 items-center">
              <Link href={"/"} onClick={handleClearNavigation}>
                <h3 className="font-display text-white text-xl sm:text-2xl font-bold hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-indigo-400 hover:to-cyan-400 transition-colors">
                  Ramiro Ocampo
                </h3>
              </Link>
            </div>
            {/* Profile dropdown */}
            <Menu as="div" className="relative ml-3">
              <div>
                <MenuButton className="relative flex rounded-full bg-white/5 border border-white/10 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">
                  <span className="absolute -inset-1.5" />
                  <span className="sr-only">Open user menu</span>
                  <Image
                    alt="Ramiro Ocampo"
                    src="/rorProfile1.jpg"
                    className="rounded-full"
                    width={32}
                    height={0}
                    style={{
                      width: "100%",
                      height: "auto",
                      objectFit: "contain",
                    }} />
                </MenuButton>
              </div>
              <MenuItems
                transition
                className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-xl bg-zinc-900/95 backdrop-blur border border-white/10 py-1 shadow-xl transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
              >
                {dataLinks.map((item, index) => (
                  <MenuItem key={item.name}>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-4 py-2 text-sm text-zinc-300 data-[focus]:bg-white/5 data-[focus]:text-white"
                    >
                      <div className="flex gap-2 items-center">
                        <span>{objIcons[item.icon]}</span>
                        <span>{item.name}</span>
                      </div>
                    </a>
                  </MenuItem>
                ))}
              </MenuItems>
            </Menu>
          </div>
        </div>
      </div>

      <DisclosurePanel className="sm:hidden">
        <div className="space-y-1 px-2 pb-3 pt-2">
          {navigation.map((item) => (
            <Link
            onClick={() => handleNavigation(item.name)}
              key={item.name}
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              className={classNames(
                item.current
                  ? "bg-white/10 text-white"
                  : "text-zinc-400 hover:bg-white/5 hover:text-white",
                "block rounded-md px-3 py-2 text-base font-medium transition-colors"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
};

export default RorNavbar;
