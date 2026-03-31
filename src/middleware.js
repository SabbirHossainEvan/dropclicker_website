// import { NextResponse } from 'next/server';

// export function middleware(request) {
//   const { pathname } = request.nextUrl;

//   // --- MOCK AUTH CHECK (Replace with real session/cookie logic when backend ready) ---
//   const sessionToken = request.cookies.get('auth-session')?.value;
//   const userRole = request.cookies.get('user-role')?.value || 'user'; // 'admin' or 'user'

//   // --- PATH DEFINITIONS ---
//   const isAuthPage = pathname.startsWith('/login') ||
//     pathname.startsWith('/signup') ||
//     pathname.startsWith('/forgot-password') ||
//     pathname.startsWith('/verify-code') ||
//     pathname.startsWith('/reset-password');

//   const isDashboardPage = pathname.startsWith('/dashboard'); // Admin area
//   const isUserPage = pathname.startsWith('/user'); // Client area

//   // --- 1. UNAUTHENTICATED USERS PROTECTION ---
//   // If no session found and user tries to access protected area, redirect to login
//   if (!sessionToken && (isDashboardPage || isUserPage)) {
//     const loginUrl = new URL('/login', request.url);
//     // Optional: save the intended path to redirect back after login
//     // loginUrl.searchParams.set('callbackUrl', pathname);
//     return NextResponse.redirect(loginUrl);
//   }

//   // --- 2. AUTHENTICATED USERS AUTH-PAGE PROTECTION ---
//   // If logged in, don't show login/signup pages. Redirect to dashboard instead.
//   if (sessionToken && isAuthPage) {
//     const target = userRole === 'admin' ? '/dashboard' : '/user/dashboard';
//     return NextResponse.redirect(new URL(target, request.url));
//   }

//   // --- 3. ROLE-BASED PROTECTION ---
//   // Specific check: Regular users cannot enter the Admin /dashboard area
//   if (sessionToken && isDashboardPage && userRole !== 'admin') {
//     return NextResponse.redirect(new URL('/user/dashboard', request.url));
//   }

//   // Allow all other requests
//   return NextResponse.next();
// }

// export const config = {
//   matcher: [

//     '/((?!api|_next/static|_next/image|favicon.ico|logo.png|.*\\..*).*)',
//   ],
// };


import { NextResponse } from 'next/server';

const BYPASS_AUTH = process.env.NODE_ENV === 'development';

export function middleware(request) {
  const { pathname } = request.nextUrl;

  const sessionToken = request.cookies.get('auth-session')?.value;
  const userRole = request.cookies.get('user-role')?.value || 'user';

  const isAuthPage =
    pathname.startsWith('/login') ||
    pathname.startsWith('/signup') ||
    pathname.startsWith('/forgot-password') ||
    pathname.startsWith('/verify-code') ||
    pathname.startsWith('/reset-password');

  const isDashboardPage = pathname.startsWith('/dashboard');
  const isUserPage = pathname.startsWith('/user');

  if (BYPASS_AUTH) {
    return NextResponse.next();
  }

  // if (!sessionToken && (isDashboardPage || isUserPage)) {
  //   const loginUrl = new URL('/login', request.url);
  //   return NextResponse.redirect(loginUrl);
  // }

  // if (sessionToken && isAuthPage) {
  //   const target = userRole === 'admin' ? '/dashboard' : '/user/dashboard';
  //   return NextResponse.redirect(new URL(target, request.url));
  // }

  // if (sessionToken && isDashboardPage && userRole !== 'admin') {
  //   return NextResponse.redirect(new URL('/user/dashboard', request.url));
  // }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|logo.png|.*\\..*).*)',
  ],
};