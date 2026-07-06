"use client";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { ModeToggle } from "./theme-toggle";
import { Card, CardContent } from "./ui/card";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";

const NavBar = () => {
  const paths = [
    { name: "home", path: "/" },
    { name: "resume", path: "/resume" },
    { name: "works", path: "/projects" },
    { name: "about-me", path: "/about" },
    { name: "contacts", path: "/contacts" },
  ];

  const [navOpen, setNavOpen] = useState(false);

  // Inside the component, after the existing useState hooks:
  const { scrollY } = useScroll();
  const [resetKey, setResetKey] = useState(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest === 0) {
      setResetKey((prev) => prev + 1); // increments to trigger remount
    }
  });

  useEffect(() => {
    if (navOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [navOpen]);

  // ---- Optional scroll-aware background (uncomment to use) ----
  // import { useScroll, useMotionValueEvent } from "motion/react";
  // const { scrollY } = useScroll();
  // const [scrolled, setScrolled] = useState(false);
  // useMotionValueEvent(scrollY, "change", (latest) => {
  //   setScrolled(latest > 50);
  // });

  return (
    <div>
      <motion.nav
        className="flex w-full mx-auto justify-between items-center m-5 lg:mt-10"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 15 }}
        key={resetKey}
      >
        {/* ---- Desktop left side (logo) ---- */}
        <Link href="/">
          <div className="lg:text-2xl">EYUEL TEKLU</div>
        </Link>

        {/* ---- Hamburger / close button ---- */}
        <motion.button
          className="lg:hidden"
          onClick={() => setNavOpen((prev) => !prev)}
          style={{ touchAction: "manipulation" }}
          aria-label="Toggle menu"
          whileTap={{ scale: 0.9 }}
          animate={{ rotate: navOpen ? 90 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {navOpen ? (
            <X className="w-10 h-10" />
          ) : (
            <Menu className="w-10 h-10" />
          )}
        </motion.button>

        {/* ---- Desktop navigation (hidden on mobile) ---- */}
        <motion.div
          className="hidden lg:flex items-center gap-2"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {paths.map((path) => (
            <motion.div
              key={path.path}
              variants={{
                hidden: { opacity: 0, y: -10 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <Link href={path.path}>
                <Button
                  className="text-base font-medium cursor-pointer relative group"
                  variant="link"
                  size="lg"
                >
                  <span>
                    <span className="text-purple-500">#</span>
                    {path.name}
                  </span>
                  {/* Animated underline on hover */}
                  <motion.span
                    className="absolute bottom-0 left-0 h-[2px] bg-purple-500"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.2 }}
                  />
                </Button>
              </Link>
            </motion.div>
          ))}
          <ModeToggle />
          {/* ---- Optional: wrap ModeToggle icon inside motion for rotation (see comment below) ---- */}
        </motion.div>
      </motion.nav>

      {/* ---- Mobile menu (AnimatePresence handles enter/exit) ---- */}
      <AnimatePresence>
        {navOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-[90%] bg-background shadow-lg z-50"
          >
            <nav className="w-full h-full p-5 overflow-y-auto">
              <div className="flex justify-between">
                <div className="lg:text-2xl p-1.5">EYUEL TEKLU</div>
                <Button
                  className="lg:hidden scale-200"
                  variant="link"
                  onClick={() => setNavOpen(false)}
                >
                  <X />
                </Button>
              </div>

              <motion.div
                className="flex flex-col gap-5 mt-[30%]"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.1 } },
                }}
              >
                {paths.map((path) => (
                  <motion.div
                    key={path.path}
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: { opacity: 1, x: 0 },
                    }}
                  >
                    <Link onClick={() => setNavOpen(false)} href={path.path}>
                      <Button
                        className="text-2xl cursor-pointer"
                        variant="link"
                        size="lg"
                      >
                        <span>
                          <span className="text-purple-500">#</span>
                          {path.name}
                        </span>
                      </Button>
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1 },
                  }}
                >
                  <ModeToggle />
                </motion.div>

                {/* Social icons */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  <Card className="self-center flex flex-row bg-background shadow-none border-none gap-1">
                    <CardContent>
                      <Link href="https://github.com/eyeyuel" target="_blank">
                        <svg
                          role="img"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-6 h-6 fill-current"
                        >
                          <title>GitHub</title>
                          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                        </svg>
                      </Link>
                    </CardContent>
                    <CardContent>
                      <Link href="mailto:eyueltk@gmail.com">
                        <svg
                          role="img"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-6 h-6 fill-current"
                        >
                          <title>Gmail</title>
                          <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
                        </svg>
                      </Link>
                    </CardContent>
                    <CardContent>
                      <Link href="https://t.me/eyuel_Teklu">
                        <svg
                          role="img"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-6 h-6 fill-current"
                        >
                          <title>Telegram</title>
                          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                        </svg>
                      </Link>
                    </CardContent>
                    <CardContent>
                      <Link href="tel:+251979409973">
                        <Phone fill="currentColor" strokeWidth={1} />
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NavBar;

// "use client";
// import { useEffect, useState } from "react";
// import { Button } from "./ui/button";
// import { Menu, Phone, X } from "lucide-react";
// import Link from "next/link";
// import { ModeToggle } from "./theme-toggle";
// import { Card, CardContent } from "./ui/card";
// import { AnimatePresence, motion } from "motion/react";

// const NavBar = () => {
//   const paths = [
//     {
//       name: "home",
//       path: "/",
//     },
//     {
//       name: "works",
//       path: "/projects",
//     },
//     {
//       name: "about-me",
//       path: "/about",
//     },
//     {
//       name: "contacts",
//       path: "/contacts",
//     },
//   ];

//   const [navOpen, setNavOpen] = useState(false);

//   useEffect(() => {
//     if (navOpen) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "";
//     }
//   }, [navOpen]);

//   return (
//     <div>
//       <nav className="flex w-full lg:w-full mx-auto bg-red justify-between items-center m-5 lg:mt-10">
//         {/* desktop */}
//         <div className="lg:text-2xl">EYUEL TEKLU</div>
//         <div
//           className="lg:hidden"
//           onClick={() => setNavOpen(navOpen ? false : true)}
//           style={{ touchAction: "manipulation" }}
//         >
//           <Menu className="w-10 h-10" size={60} />
//         </div>
//         <div className="hidden lg:block">
//           {paths.map((path) => (
//             <Link key={path.path} href={path.path}>
//               <Button
//                 className="text-base font-medium cursor-pointer"
//                 variant="link"
//                 size={"lg"}
//               >
//                 <span>
//                   <span className="text-purple-500">#</span>
//                   {path.name}
//                 </span>
//               </Button>
//             </Link>
//           ))}

//           <ModeToggle />
//         </div>
//       </nav>
//       {/* mobile */}
//       <AnimatePresence>
//         {navOpen && (
//           <motion.div
//             initial={{ x: "100%" }}
//             animate={{ x: 0 }}
//             exit={{ x: "100%" }}
//             transition={{ type: "spring", stiffness: 300, damping: 30 }}
//             className="fixed top-0 right-0 h-full w-[90%] bg-background shadow-lg z-50"
//           >
//             <nav className="w-full h-full p-5 overflow-y-auto">
//               <div className="flex justify-between">
//                 <div className="lg:text-2xl p-1.5">EYUEL TEKLU</div>
//                 <Button
//                   className="lg:hidden scale-200"
//                   variant={"link"}
//                   onClick={() => setNavOpen(navOpen ? false : true)}
//                 >
//                   <X />
//                 </Button>
//               </div>
//               <div className="flex flex-col gap-5 mt-[30%]">
//                 {paths.map((path) => (
//                   <Link
//                     onClick={() => setNavOpen(false)}
//                     key={path.path}
//                     href={path.path}
//                   >
//                     <Button
//                       className="text-2xl cursor-pointer"
//                       variant="link"
//                       size={"lg"}
//                     >
//                       <span>
//                         <span className="text-purple-500">#</span>
//                         {path.name}
//                       </span>
//                     </Button>
//                   </Link>
//                 ))}
//                 <div className="ml-[5%]">
//                   <ModeToggle />
//                 </div>
//                 <Card className="self-center flex flex-row bg-background shadow-none border-none gap-1">
//                   <CardContent>
//                     <Link href={"https://github.com/eyeyuel"} target="_blank">
//                       <svg
//                         role="img"
//                         viewBox="0 0 24 24"
//                         xmlns="http://www.w3.org/2000/svg"
//                         className="w-6 h-6  fill-current"
//                       >
//                         <title>GitHub</title>
//                         <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
//                       </svg>
//                     </Link>
//                   </CardContent>
//                   <CardContent>
//                     <Link href={`mailto:eyueltk@gmail.com`}>
//                       <svg
//                         role="img"
//                         viewBox="0 0 24 24"
//                         xmlns="http://www.w3.org/2000/svg"
//                         className="w-6 h-6  fill-current"
//                       >
//                         <title>Gmail</title>
//                         <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
//                       </svg>
//                     </Link>
//                   </CardContent>
//                   <CardContent>
//                     <Link href={"https://t.me/eyuel_Teklu"}>
//                       <svg
//                         role="img"
//                         viewBox="0 0 24 24"
//                         xmlns="http://www.w3.org/2000/svg"
//                         className="w-6 h-6  fill-current"
//                       >
//                         <title>Telegram</title>
//                         <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
//                       </svg>
//                     </Link>
//                   </CardContent>
//                   <CardContent>
//                     <Link href={`tel:+251979409973`}>
//                       <Phone fill="currentColor" strokeWidth={1} />
//                     </Link>
//                   </CardContent>
//                 </Card>
//               </div>
//             </nav>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default NavBar;
