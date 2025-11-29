import { UserManager } from "oidc-client-ts";

const settings = {
  authority:     "https://accounts.google.com",
  client_id:     import.meta.env.VITE_GOOGLE_CLIENT_ID,
  redirect_uri:  "http://localhost:3000/auth/callback",
  response_type: "code",
  scope:         "openid profile email",
}

const userManager = new UserManager(settings);

export {
  userManager
}
