"use client";
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "./ui/navbar-menu";
import { cn } from "../lib/utils";

export function NavbarDemo() {
  return (
    <div className="relative w-full flex items-center justify-center">
      <Navbar className="top-2" />
      <p className="text-black dark:text-white">
      </p>
    </div>
  );
}

function Navbar({
  className
}) {
  const [active, setActive] = useState(null);
  return (
    <div
    // inorder to make a link use:               href={"https://vlntr.now/history" }
      className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50 ", className)}>
      <Menu setActive={setActive}>
        <MenuItem setActive={setActive} active={active} item="Contact">
          <div className="flex flex-col space-y-4 text-sm">
            <HoveredLink href="/web-dev">Email</HoveredLink>
            <HoveredLink href="/interface-design">Via Phone</HoveredLink>

          </div>
        </MenuItem>
        <MenuItem setActive={setActive} active={active} item="About Us">
          <div className="  text-sm grid grid-cols-2 gap-10 p-4">
            <ProductItem
              title="History"
              src="https://t4.ftcdn.net/jpg/02/67/83/03/360_F_267830347_XYaOxKd61vpGvHiCr8uxLhv0RFGfNI2l.jpg"
              description="Learn more about how this website was founded" />
            <ProductItem
              title="The future"
              src="https://miro.medium.com/v2/resize:fit:1400/1*IPB1WB5fFubOwSiMO3jfrg.jpeg"
              description="Little sneek apeeks of our future at vlntr.now" />
           
          </div>
        </MenuItem>
        <MenuItem setActive={setActive} active={active} item="VLNTRS">
          <div className="flex flex-col space-y-4 text-sm">
            <HoveredLink href="/hobby">Locations</HoveredLink>
            <HoveredLink href="/individual">Companies</HoveredLink>
            <HoveredLink href="/team">Local</HoveredLink>
          </div>
        </MenuItem>
      </Menu>
    </div>
  );
}
import { motion } from "framer-motion";