//// middleware.ts (in project root)
//import { NextRequest, NextResponse } from 'next/server';

//export function middleware(request: NextRequest) {
//  // Get your auth token (you'll need to check what your cookie is called)
//  const authToken = request.cookies.get('access_token')?.value;

//  const { pathname } = request.nextUrl;

//  // Define protected routes
//  const isProtectedRoute = pathname.startsWith('/dashboard');
//  const isAuthRoute = pathname.startsWith('/');

//  // If no token and trying to access protected route → redirect to login
//  if (!authToken && isProtectedRoute) {
//    return NextResponse.redirect(new URL('/', request.url));
//  }

//  // If has token and trying to access auth pages → redirect to dashboard
//  if (authToken && isAuthRoute) {
//    return NextResponse.redirect(new URL('/dashboard', request.url));
//  }

//  return NextResponse.next();
//}

//export const config = {
//  matcher: [
//    '/((?!api|_next/static|_next/image|favicon.ico|dashboard).*)',
//  ],
//};

console.log("running");
