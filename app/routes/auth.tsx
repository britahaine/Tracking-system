import type { Route } from "./+types/auth";
import { usePuterStore } from "~/lib/puter";
import { useLocation, useNavigate, type NavigateFunction } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumid | Auth" },
    { name: "description", content: "Log into your account." },
  ];
}

export default function Auth() {
  const { isLoading, auth,} = usePuterStore();
  const location = useLocation();
  const next = location.search.split("next=")[1] ?? "/";
  const navigate:NavigateFunction = useNavigate();

  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen flex items-center justify-center p-4">
      <div className="gradient-border shadow-lg w-full max-w-md">
        <section className="flex flex-col gap-8 bg-white rounded-2xl p-10">
          <div className="flex flex-col items-center gap-2 text-center">
            <h1>Welcome</h1>
            <h2>Log into your account</h2>
          </div>

          <div className="flex flex-col gap-4 items-center">
            {isLoading && !auth.isAuthenticated ? (
              <p className="text-sm text-gray-600">Checking your session...</p>
            ) : auth.isAuthenticated ? (
              <button className="auth-button" onClick={auth.signOut}>
                Log Out
              </button>
            ) : (
              <button
                className="auth-button"
                onClick={async () => {
                  await auth.signIn();
                  if (usePuterStore.getState().auth.isAuthenticated) {
                    navigate(next, { replace: true });
                  }
                }}
              >
                Log In
              </button>
            )}
          </div>

          <p className="text-gray-600 text-center">
            Please log in to your account.
          </p>
        </section>
      </div>
    </main>
  );
}
