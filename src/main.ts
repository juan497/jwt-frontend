import { loginAndSaveToken, fetchSecret } from './auth';

async function testAuth() {
  try {
    await loginAndSaveToken("admin", "password123");
    console.log("Token saved to localStorage!");

    const secret = await fetchSecret();
    console.log("Secret data:", secret);
  } catch (err) {
    console.error("Auth error:", err);
  }
}

testAuth();
