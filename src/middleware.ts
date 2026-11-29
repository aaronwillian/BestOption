import { withAuth } from "next-auth/middleware";

export default withAuth(
  function middleware(req) {
    // Optionally add more complex checks here if needed
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        // Apenas ADMIN pode acessar rotas protegidas pelo middleware (ex: /admin)
        return token?.role === "ADMIN";
      },
    },
    pages: {
      signIn: "/login",
    }
  }
);

export const config = {
  matcher: ["/admin/:path*"],
};
