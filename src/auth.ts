const API_URL = "https://localhost:5001"; // Match your ASP.NET Core port

// Helper function to read a specific cookie by name
function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return parts.pop()?.split(";").shift() || null;
  }
  return null;
}

// 1. Call /login and save the returned JWT into a regular cookie
export async function loginAndSaveToken(username: string, password: string) {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  // Matches Results.Ok(new { token }) from Program.cs
  const data: { token: string } = await response.json();

  // Save as a regular cookie (accessible via JS, expires in 1 hour)
  // Note: Omit 'Secure' if your Vite frontend is running on http://localhost:5173
  document.cookie = `jwt_token=${data.token}; path=/; max-age=3600; SameSite=Lax`;
}

// 2. Read the JWT from the cookie and call /secret
export async function fetchSecret() {
  const token = getCookie("jwt_token");

  if (!token) {
    throw new Error("No token found in cookies");
  }

  const response = await fetch(`${API_URL}/secret`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Unauthorized");
  }

  return await response.json();
}

// Optional: Helper to delete the cookie on logout
export function logout() {
  document.cookie = "jwt_token=; path=/; max-age=0";
}
