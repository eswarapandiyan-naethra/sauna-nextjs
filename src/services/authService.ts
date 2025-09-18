import axios from "axios";

export async function login(username: string, password: string) {
  const { data } = await axios.post(
    process.env.NEXT_PUBLIC_WP_API_URL + "/wp-json/jwt-auth/v1/token",
    { username, password }
  );
  return data; // returns { token, user_email, user_nicename, user_display_name }
}
