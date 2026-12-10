import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { BookButton, WhatsAppLink } from "@/components/common/cta";
import { SocialLinks } from "@/components/common/ContactInfo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { site } from "@/config/site";
import { images } from "@/data/images";
import { mainNav } from "@/data/navigation";
import { coreServices } from "@/data/services";

const linkClass =
  "whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium text-ink/75 transition-colors hover:text-forest data-[status=active]:bg-forest data-[status=active]:text-cream 2xl:px-3.5 2xl:text-sm";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 24) {
        setHidden(false);
        lastY.current = y;
        return;
      }
      if (Math.abs(y - lastY.current) < 8) return;
      setHidden(y > lastY.current && y > 80);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-transparent transition-transform duration-300 ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1380px] items-center justify-between gap-6 px-5 md:px-8">
        <Link
          to="/"
          aria-label={`${site.name} — home`}
          className="flex shrink-0 items-center gap-3 rounded-full bg-[#FAFBF5]/80 px-3 py-1.5 backdrop-blur-md"
        >
          <img
            src={images.logo}
            alt=""
            width={56}
            height={56}
            className="size-14 shrink-0 object-contain"
          />
          <span className="leading-none whitespace-nowrap">
            <span className="block font-display text-xl font-medium tracking-tight text-forest">{site.shortName}</span>
            <span className="mt-0.5 block text-[0.7rem] font-medium text-muted-foreground">{site.subtitle}</span>
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-1.5 rounded-full border border-black/75 bg-[#FAFBF5] px-2 py-1 shadow-soft xl:flex 2xl:gap-3"
        >
          {mainNav.map((item) =>
            item.to === "/services" ? (
              <div key={item.to} className="flex shrink-0 items-center gap-0.5">
                <Link to={item.to} className={linkClass} activeOptions={{ exact: false }}>
                  {item.label}
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    aria-label="Show nutrition services"
                    className="grid size-6 shrink-0 place-items-center rounded-full text-ink/65 transition-colors hover:bg-forest/10 hover:text-forest"
                  >
                    <ChevronDown aria-hidden className="size-3.5" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="center" sideOffset={12} className="w-76 rounded-xl border-border bg-white p-1.5 shadow-lift">
                    {coreServices.map((s) => (
                      <DropdownMenuItem
                        key={s.id}
                        asChild
                        className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-ink focus:bg-sage-soft focus:text-forest"
                      >
                        <Link to="/services/$slug" params={{ slug: s.id }}>
                          {s.title}
                        </Link>
                      </DropdownMenuItem>
                    ))}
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

        <div className="flex shrink-0 items-center gap-3">
          <BookButton location="header" className="hidden px-5 py-2.5 sm:inline-flex">
            Book Consultation
          </BookButton>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="grid size-10 place-items-center rounded-lg border border-forest/20 text-forest transition-colors hover:bg-forest/5 xl:hidden"
            >
              <Menu aria-hidden className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-full flex-col overflow-y-auto border-0 bg-cream p-0 sm:max-w-md [&>button]:hidden"
            >
              <div className="flex h-18 items-center justify-between border-b border-forest/10 px-6">
                <SheetTitle className="font-display text-lg text-forest">{site.name}</SheetTitle>
                <SheetDescription className="sr-only">Website navigation</SheetDescription>
                <SheetClose aria-label="Close menu" className="grid size-10 place-items-center rounded-lg border border-forest/20 text-forest">
                  <X aria-hidden className="size-5" />
                </SheetClose>
              </div>
              <nav aria-label="Mobile" className="flex-1 px-6 pt-4">
                <ul>
                  {mainNav.map((item) => (
                    <li key={item.to} className="border-b border-forest/10">
                      <Link
                        to={item.to}
                        onClick={() => setOpen(false)}
                        activeOptions={{ exact: item.to === "/" }}
                        className="block py-3.5 font-display text-xl text-forest data-[status=active]:text-[#3A7D38]"
                      >
                        {item.label}
                      </Link>
                    </li>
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
