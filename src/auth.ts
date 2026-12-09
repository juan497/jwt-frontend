const API_URL = "https://localhost:5001"; // Match your ASP.NET Core port

// 1. Call /login and save the returned JWT into localStorage
export async function loginAndSaveToken(username: string, password: string) {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  // Matches `Results.Ok(new { token })` from Program.cs
  const data: { token: string } = await response.json();
  
  localStorage.setItem("jwt_token", data.token);
}

// 2. Read the JWT from localStorage and call /secret
export async function fetchSecret() {
  const token = localStorage.getItem("jwt_token");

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
