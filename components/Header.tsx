"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  User,
  Shield,
  LogOut,
  Vote,
  ClipboardCheck,
  Settings,
  Sun,
  Moon,
  Monitor,
  FileCheck2,
} from "lucide-react";
import { useTheme, type Theme } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";

interface UserData {
  student_id: string;
  name: string;
  isAdmin: boolean;
  isRootAdmin?: boolean;
}

export default function Header() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/check", {
      credentials: "include",
    })
      .then(async (response) => {
        if (cancelled || !response.ok) return;
        const data = await response.json();
        if (!cancelled && data.authenticated && data.user) {
          setUser(data.user);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          console.error("Failed to fetch user data:", error);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "GET",
        credentials: "include",
      });
      window.location.href = "/";
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const navItems = [
    { href: "/vote", label: "投票活動", match: pathname?.startsWith("/vote") },
    { href: "/verify", label: "公開驗票", match: pathname?.startsWith("/verify") },
  ];

  let ThemeIcon = Monitor;
  if (theme === "dark") {
    ThemeIcon = Moon;
  } else if (theme === "light") {
    ThemeIcon = Sun;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-surface">
      <div className="page-container flex h-14 items-center justify-between gap-2 sm:gap-3">
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center gap-3 md:gap-4"
        >
          {/* Desktop official banner */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://static.nthusa.tw/brand/banners/purple-h.png"
            alt="國立清華大學學生會"
            className="hidden h-7 w-auto object-contain md:block dark:md:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://static.nthusa.tw/brand/banners/white-h.png"
            alt="國立清華大學學生會"
            className="hidden h-7 w-auto object-contain dark:md:block"
          />

          {/* Mobile official small mark */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://static.nthusa.tw/brand/logos/purple.png"
            alt="國立清華大學學生會"
            className="block h-7 w-7 shrink-0 object-contain md:hidden dark:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://static.nthusa.tw/brand/logos/white.png"
            alt="國立清華大學學生會"
            className="hidden h-7 w-7 shrink-0 object-contain dark:block dark:md:hidden"
          />

          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-border md:block"
          />

          <span className="font-feature-wordmark whitespace-nowrap text-[18px] font-semibold leading-[1.3] text-text-primary">
            投票系統
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {/* Desktop Navigation */}
          <nav
            aria-label="主要導覽"
            className="hidden items-center gap-1 md:flex"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative inline-flex h-9 items-center rounded-md px-3.5 text-[14px] font-medium transition-colors",
                  item.match
                    ? "text-text-primary"
                    : "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
                )}
              >
                {item.label}
                {item.match && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-primary-text"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Theme Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-11 w-11 text-text-tertiary hover:text-text-primary md:h-9 md:w-9"
                aria-label="切換外觀主題"
              >
                <ThemeIcon className="h-4 w-4" aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-36">
              <DropdownMenuLabel className="text-xs font-medium text-text-tertiary">
                外觀主題
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup
                value={theme}
                onValueChange={(val) => setTheme(val as Theme)}
              >
                <DropdownMenuRadioItem value="system">
                  <Monitor className="mr-2 h-4 w-4" aria-hidden="true" />
                  跟隨系統
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="light">
                  <Sun className="mr-2 h-4 w-4" aria-hidden="true" />
                  亮色
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="dark">
                  <Moon className="mr-2 h-4 w-4" aria-hidden="true" />
                  暗色
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {loading ? (
            <div
              className="h-9 w-16 animate-pulse rounded-md bg-surface-sunken"
              aria-hidden="true"
            />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-11 gap-2 px-2 md:h-9 md:px-2.5"
                  aria-label="帳號選單"
                >
                  <Avatar className="h-7 w-7">
                    <AvatarFallback className="bg-primary text-on-primary">
                      <User className="h-4 w-4" aria-hidden="true" />
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden max-w-[140px] truncate text-[14px] font-medium text-text-primary sm:inline">
                    {user.isAdmin && "[管理員] "}
                    {user.name}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-[14px] font-medium leading-none text-text-primary">
                      {user.isAdmin && "[管理員] "}
                      {user.name}
                    </p>
                    <p className="tabular-nums text-[12px] font-normal leading-none text-text-tertiary">
                      {user.student_id}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/vote">
                    <Vote className="mr-2 h-4 w-4" aria-hidden="true" />
                    投票活動
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/vote/certificate">
                    <FileCheck2 className="mr-2 h-4 w-4" aria-hidden="true" />
                    投票證明
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/verify">
                    <ClipboardCheck className="mr-2 h-4 w-4" aria-hidden="true" />
                    公開驗票
                  </Link>
                </DropdownMenuItem>
                {user.isAdmin && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/admin">
                        <Shield className="mr-2 h-4 w-4" aria-hidden="true" />
                        管理後台
                      </Link>
                    </DropdownMenuItem>
                    {user.isRootAdmin && (
                      <DropdownMenuItem asChild>
                        <Link href="/admin/settings">
                          <Settings className="mr-2 h-4 w-4" aria-hidden="true" />
                          管理員設定
                        </Link>
                      </DropdownMenuItem>
                    )}
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-danger-text focus:text-danger-text"
                >
                  <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
                  登出
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild className="h-11 px-3.5 md:h-9">
              <Link href="/login">登入</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
