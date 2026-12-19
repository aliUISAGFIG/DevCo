import { Suspense, lazy, useEffect, useState } from 'react';
import { Link, matchPath, NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import {
  Moon,
  Sun,
  Menu,
  Plus,
  ArrowUpRight,
  ChevronDown,
  LogOut,
  UserRound,
} from 'lucide-react';

import { DropdownMenu } from 'radix-ui';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { api } from '@/api/endpoints';
import { sitzungUebernehmen } from '@/api/session';
import {useMe, useUngeleseneNachrichten,} from '@/api/queries';
import { useMockApi } from '@/app/config/env';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Avatar, Skeleton } from '@/components/shared/common';
import { cn } from '@/lib/utils';
import logo from '@/assets/edameh-logo.png';

const DevToolbar = import.meta.env.DEV
    ? lazy(() => import('@/mocks/DevToolbar'))
    : null;

export function Logo() {
  return (
      <Link
          to="/"
          aria-label="Edameh – Startseite"
          className="inline-flex min-h-11 shrink-0 items-center rounded-lg"
      >
      <span className="relative block w-28 sm:w-40">

        <img
            src={logo}
            alt="Edameh"
            width={2048}
            height={682}
            className="block h-auto w-full dark:[clip-path:inset(0_70%_0_0)]"
        />

        <img
            src={logo}
            alt=""
            aria-hidden="true"
            width={2048}
            height={682}
            className="pointer-events-none absolute inset-0 hidden h-full w-full dark:block [clip-path:inset(0_0_0_30%)] [filter:brightness(0)_invert(1)]"
        />

      </span>
      </Link>
  );
}
function NachrichtenLabel({
                            label,
                            ungelesen,
                          }: {
  label: string;
  ungelesen: boolean;
}) {

  return (
      <span className="relative inline-flex">

            {label}

        {ungelesen && (

            <span
                aria-hidden="true"
                className="absolute -right-2 -top-1 size-2 rounded-full bg-red-500 ring-2 ring-card"
            />

        )}

        </span>
  );
}

export function Layout() {

  const me = useMe();
  const client = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();

  const chatAnsicht = Boolean(
      matchPath('/nachrichten/:id', location.pathname) ||
      matchPath('/nachrichten/neu/:anzeigenId', location.pathname),
  );

  const nachrichtenAnsicht = Boolean(
      matchPath('/nachrichten', location.pathname),
  );
  const indikatorAktiv =
      !chatAnsicht &&
      !nachrichtenAnsicht &&
      !me.isError;

  const ungeleseneNachrichten =
      useUngeleseneNachrichten(
          me.data?.id,
          indikatorAktiv,
      );

  const hatUngelesene =
      !!me.data &&
      indikatorAktiv &&
      ungeleseneNachrichten.isSuccess &&
      ungeleseneNachrichten.data.ungelesen;

  const [mobile, setMobile] = useState(false);
  const [logoutPending, setLogoutPending] = useState(false);

  const [dark, setDark] = useState(() => {
    try {
      return (
          localStorage.getItem('edameh-theme') === 'dark' ||
          (!localStorage.getItem('edameh-theme') &&
              matchMedia('(prefers-color-scheme: dark)').matches)
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);

    try {
      localStorage.setItem(
          'edameh-theme',
          dark ? 'dark' : 'light',
      );
    } catch {
      // Der lokale Speicher kann deaktiviert sein.
    }
  }, [dark]);

  useEffect(() => {
    document.title = 'Edameh · Gemeinsam weiterbauen';

    window.scrollTo({ top: 0 });

    document
        .getElementById('main-content')
        ?.focus({ preventScroll: true });

  }, [location.pathname]);

  async function logout() {

    if (!me.data) return;

    const benutzerId = me.data.id;

    setLogoutPending(true);

    try {
      await api.logout(benutzerId);

      sitzungUebernehmen(client, null);

      setMobile(false);

      await navigate('/');

      toast.success('Du bist abgemeldet.');

    } catch (e) {
      toast.error(
          e instanceof Error
              ? e.message
              : 'Abmelden fehlgeschlagen.',
      );
    } finally {
      setLogoutPending(false);
    }
  }

  const links = [
    ['/', 'Start'],
    ['/anzeigen', 'Anzeigen entdecken'],
    ...(me.data
        ? [
          ['/nachrichten', 'Nachrichten'],
          ['/meine-anzeigen', 'Meine Anzeigen'],
        ]
        : []),
  ];

  if (chatAnsicht) {
    return (
        <main
            id="main-content"
            tabIndex={-1}
            className="flex h-dvh min-h-0 min-w-0 w-full flex-col overflow-hidden outline-none"
        >
          <Suspense fallback={<Skeleton />}>
            <Outlet />
          </Suspense>
        </main>
    );
  }

  return (
      <div
          className={cn(
              'flex flex-col',
              nachrichtenAnsicht
                  ? 'h-dvh overflow-hidden'
                  : 'min-h-dvh',
          )}
      >

        <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:bg-card focus:p-4"
        >
          Zum Inhalt springen
        </a>

        <header className="sticky top-0 z-40 shrink-0 border-b bg-card/95 backdrop-blur">

          <div
              className={cn(
                  'flex h-[72px] items-center gap-3 lg:gap-6',
                  nachrichtenAnsicht
                      ? 'w-full px-4 md:px-6'
                      : 'container-app',
              )}
          >

            <Logo />

            <nav
                aria-label="Hauptnavigation"
                className="hidden items-center gap-5 lg:flex"
            >

              {links.map(([href, label]) => (

                  <NavLink
                      key={href}
                      to={href!}
                      end={href === '/'}

                      aria-label={
                        href === '/nachrichten' && hatUngelesene
                            ? 'Nachrichten – ungelesene Nachrichten'
                            : undefined
                      }

                      className={({ isActive }) =>
                          cn(
                              'border-b-2 py-6 text-sm font-medium transition-colors',
                              isActive
                                  ? 'border-primary text-primary'
                                  : 'border-transparent text-muted-foreground hover:text-foreground',
                          )
                      }
                  >

                    <NachrichtenLabel
                        label={label!}
                        ungelesen={
                            href === '/nachrichten' &&
                            hatUngelesene
                        }
                    />

                  </NavLink>

              ))}

            </nav>

            <div className="ml-auto flex items-center gap-2">

              <Button
                  variant="ghost"
                  size="icon"
                  aria-label={
                    dark
                        ? 'Helles Design aktivieren'
                        : 'Dunkles Design aktivieren'
                  }
                  title={
                    dark
                        ? 'Helles Design aktivieren'
                        : 'Dunkles Design aktivieren'
                  }
                  onClick={() => setDark(!dark)}
              >
                {dark ? <Sun /> : <Moon />}
              </Button>

              {me.data ? (
                  <>
                    <Button
                        asChild
                        size="sm"
                        className="hidden sm:inline-flex"
                    >
                      <Link to="/anzeigen/neu">
                        <Plus />
                        Anzeige aufgeben
                      </Link>
                    </Button>

                    <DropdownMenu.Root>
                      <DropdownMenu.Trigger asChild>
                        <button
                            className="hidden min-h-11 items-center gap-2 rounded-lg p-1.5 lg:flex"
                            aria-label="Benutzermenü"
                            title="Mein Profil und Abmelden"
                        >
                          <Avatar name={me.data.anzeigename} />
                          <ChevronDown size={14} />
                        </button>
                      </DropdownMenu.Trigger>

                      <DropdownMenu.Portal>
                        <DropdownMenu.Content
                            align="end"
                            sideOffset={8}
                            className="menu-content z-50 min-w-48 rounded-xl border bg-card p-2 shadow-lg"
                        >
                          <DropdownMenu.Label className="px-2 py-2 text-xs text-muted-foreground">
                            {me.data.anzeigename}
                          </DropdownMenu.Label>

                          <DropdownMenu.Item asChild>
                            <Link
                                to="/profil"
                                className="flex items-center gap-2 rounded-md p-2 text-sm outline-none focus:bg-muted"
                            >
                              <UserRound size={15} />
                              Mein Profil
                            </Link>
                          </DropdownMenu.Item>

                          <DropdownMenu.Item
                              disabled={logoutPending}
                              onSelect={() => void logout()}
                              className="flex cursor-pointer items-center gap-2 rounded-md p-2 text-sm outline-none focus:bg-muted"
                          >
                            <LogOut size={15} />
                            Abmelden
                          </DropdownMenu.Item>
                        </DropdownMenu.Content>
                      </DropdownMenu.Portal>
                    </DropdownMenu.Root>
                  </>

              ) : (
                  !me.isPending && (
                      <div className="hidden items-center gap-2 sm:flex">

                        <Button variant="ghost" size="sm" asChild>
                          <Link to="/anmelden">Anmelden</Link>
                        </Button>

                        <Button size="sm" asChild>
                          <Link to="/registrieren">
                            Registrieren
                            <ArrowUpRight />
                          </Link>
                        </Button>

                      </div>
                  )
              )}

              <Button
                  className="lg:hidden"
                  variant="ghost"
                  size="sm"
                  aria-label={
                    hatUngelesene
                        ? 'Menü öffnen – ungelesene Nachrichten'
                        : 'Menü öffnen'
                  }
                  aria-expanded={mobile}
                  onClick={() => setMobile(true)}
              >

                <Menu />

                <NachrichtenLabel
                    label="Menü"
                    ungelesen={hatUngelesene}
                />

              </Button>

            </div>
          </div>

          {/* Im Chat wird die zweite mobile Navigationsleiste ausgeblendet. */}
          {!nachrichtenAnsicht && (
              <div className="container-app flex items-center justify-between gap-3 border-t py-2 sm:hidden">

                <Link
                    to="/anzeigen"
                    className="inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground hover:text-primary"
                >
                  Anzeigen
                </Link>

                <Button size="sm" asChild>
                  <Link to={me.data ? '/anzeigen/neu' : '/anmelden'}>
                    {me.data ? <Plus /> : <UserRound />}

                    {me.data
                        ? 'Anzeige aufgeben'
                        : 'Anmelden'}
                  </Link>
                </Button>

              </div>
          )}

        </header>

        <Dialog
            sheet
            open={mobile}
            onOpenChange={setMobile}
            title="Navigation"
        >
          <nav
              className="flex flex-col gap-2"
              aria-label="Mobile Navigation"
          >
            {[
              ...links,
              ...(me.data
                  ? [
                    ['/anzeigen/neu', 'Anzeige aufgeben'],
                    ['/profil', 'Mein Profil'],
                  ]
                  : [
                    ['/anmelden', 'Anmelden'],
                    ['/registrieren', 'Registrieren'],
                  ]),
            ].map(([to, label]) => (
                <NavLink
                    className={({ isActive }) =>
                        cn(
                            'rounded-lg p-3 text-sm transition-colors hover:bg-muted',
                            isActive &&
                            'bg-accent font-semibold text-primary',
                        )
                    }

                    key={to}
                    to={to!}

                    aria-label={
                      to === '/nachrichten' && hatUngelesene
                          ? 'Nachrichten – ungelesene Nachrichten'
                          : undefined
                    }

                    end
                    onClick={() => setMobile(false)}
                >

                  <NachrichtenLabel
                      label={label!}
                      ungelesen={
                          to === '/nachrichten' &&
                          hatUngelesene
                      }
                  />

                </NavLink>
            ))}

            {me.data && (
                <Button
                    variant="outline"
                    disabled={logoutPending}
                    onClick={() => void logout()}
                >
                  Abmelden
                </Button>
            )}

          </nav>
        </Dialog>

        {/* Der Nachrichtenbereich nutzt die gesamte verfügbare Fläche. */}
        <main
            id="main-content"
            tabIndex={-1}
            className={cn(
                'min-w-0 flex-1 outline-none',
                nachrichtenAnsicht
                    ? 'flex min-h-0 w-full flex-col overflow-hidden p-2 sm:p-3 lg:p-4'
                    : 'container-app py-6 md:py-10',
            )}
        >

          <motion.div
              key={location.pathname}
              className={
                nachrichtenAnsicht
                    ? 'flex min-h-0 flex-1 flex-col overflow-y-auto'
                    : undefined
              }
              initial={
                nachrichtenAnsicht
                    ? false
                    : { opacity: 0, y: 5 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
          >
            <Suspense fallback={<Skeleton />}>
              <Outlet />
            </Suspense>
          </motion.div>

        </main>

        {/* Auf Nachrichtenseiten wird kein Footer benötigt. */}
        {!nachrichtenAnsicht && (
            <footer className="mt-12 border-t bg-card">
              <div className="container-app flex flex-wrap items-center justify-between gap-4 py-7">

                <Logo />

                <p className="text-xs text-muted-foreground">
                  Aus Ideen wird mehr. Gemeinsam.
                </p>

                <span className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Edameh
            </span>

              </div>
            </footer>
        )}

        {DevToolbar && useMockApi && (
            <Suspense>
              <DevToolbar />
            </Suspense>
        )}

      </div>
  );
}