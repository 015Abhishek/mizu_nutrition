import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

import logo from "@/assets/logo.jpg.asset.json";
import { BookButton, WhatsAppLink } from "@/components/common/cta";
import { SocialLinks } from "@/components/common/ContactInfo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { site } from "@/config/site";
import { mainNav } from "@/data/navigation";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const linkClass =
  "relative py-2 text-sm font-medium text-ink/80 transition-colors hover:text-forest after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-coral after:transition-transform after:duration-300 hover:after:scale-x-100 data-[status=active]:text-forest data-[status=active]:after:scale-x-100";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white/90 backdrop-blur-md transition-shadow duration-300",
        scrolled ? "shadow-soft" : "shadow-none",
      )}
    >
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Link to="/" aria-label={`${site.name} — home`} className="shrink-0">
          <img src={logo.url} alt={`${site.name} logo`} width={640} height={723} className="h-[4.5rem] w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          {mainNav.map((item) =>
            item.to === "/services" ? (
              <div key={item.to} className="flex items-center gap-0.5">
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    aria-label="Show all nutrition services"
                    className="grid size-7 place-items-center rounded-full text-ink/70 transition-colors hover:bg-sage-soft hover:text-forest data-[state=open]:bg-sage-soft"
                  >
                    <ChevronDown aria-hidden className="size-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="center" sideOffset={14} className="w-80 rounded-xl border-border bg-white p-2 shadow-lift">
                    {services.map((s) => (
                      <DropdownMenuItem key={s.slug} asChild className="cursor-pointer rounded-lg px-3 py-2.5 text-sm font-medium text-ink focus:bg-sage-soft focus:text-forest">
                        <Link to="/services/$slug" params={{ slug: s.slug }}>
                          {s.title}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild className="cursor-pointer rounded-lg px-3 py-2.5 text-sm font-semibold text-forest focus:bg-sage-soft">
                      <Link to="/services">View all services</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <Link key={item.to} to={item.to} className={linkClass} activeOptions={{ exact: item.to === "/" }}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <BookButton location="header" className="hidden px-5 py-3 sm:inline-flex">
            Book Consultation
          </BookButton>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="grid size-11 place-items-center rounded-full border border-forest/20 text-forest transition-colors hover:bg-sage-soft xl:hidden"
            >
              <Menu aria-hidden className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              data-lenis-prevent
              className="flex w-full flex-col overflow-y-auto border-0 bg-cream p-0 sm:max-w-md [&>button]:hidden"
            >
              <div className="flex h-20 items-center justify-between px-6">
                <SheetTitle className="font-display text-xl text-forest">{site.name}</SheetTitle>
                <SheetDescription className="sr-only">Website navigation</SheetDescription>
                <SheetClose aria-label="Close menu" className="grid size-11 place-items-center rounded-full border border-forest/20 text-forest">
                  <X aria-hidden className="size-5" />
                </SheetClose>
              </div>
              <nav aria-label="Mobile" className="flex-1 px-6 pt-4">
                <ul>
                  {mainNav.map((item, i) => (
                    <motion.li
                      key={item.to}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="border-b border-forest/10"
                    >
                      <Link
                        to={item.to}
                        onClick={() => setOpen(false)}
                        activeOptions={{ exact: item.to === "/" }}
                        className="block py-4 font-display text-2xl text-forest data-[status=active]:text-coral-deep"
                      >
                        {item.label}
                      </Link>
                      {item.to === "/services" ? (
                        <ul className="pb-4 pl-1">
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link
                                to="/services/$slug"
                                params={{ slug: s.slug }}
                                onClick={() => setOpen(false)}
                                className="block py-1.5 text-sm text-ink/75 hover:text-forest"
                              >
                                {s.shortTitle}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="space-y-3 px-6 pt-6 pb-8">
                <div onClick={() => setOpen(false)}>
                  <BookButton location="mobile_menu" className="w-full" />
                </div>
                <WhatsAppLink location="mobile_menu" className="w-full" />
                <SocialLinks className="justify-center pt-2 text-forest" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
