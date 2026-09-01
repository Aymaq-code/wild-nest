import { NextResponse } from "next/server";
import { auth } from "./lib/auth";

export default auth((req) => {
  //console.log(req.auth);

  if (!req.auth) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
});

export const config = {
  matcher: ["/reservations/:path*"],
};
