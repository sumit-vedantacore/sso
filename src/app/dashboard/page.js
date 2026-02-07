// src/app/dashboard/page.js
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const cookieStore = await cookies();

  const accessToken = cookieStore.get("access_token");
  const userCookie = cookieStore.get("user");

  // 🔐 ENFORCEMENT: no token = no access
  if (!accessToken) {
    redirect("/api/auth/login");
  }

  const user = userCookie
    ? JSON.parse(userCookie.value)
    : null;

  return (
    <div>
      <h1>Dashboard</h1>

      {user ? (
        <>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </>
      ) : (
        <p>User logged in, but no profile data</p>
      )}

      <a href="/api/auth/logout">Logout</a>
    </div>
  );
}
