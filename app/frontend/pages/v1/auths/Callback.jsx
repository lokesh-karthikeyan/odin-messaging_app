import { useEffect } from "react";
import { usePage } from "@inertiajs/react";
import useRoutes from "../../../hooks/useRoutes";

const Callback = () => {
  const { code } = usePage().props;
  const routes = useRoutes();

  useEffect(() => {
    const url = routes.googleAuth();

    async function finalizeLogin() {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      const data = await res.json();
      window.location.href = data.redirect;
    }

    if (code) finalizeLogin();
  }, [code]);

  return <p>Signing you in…</p>;
};

export default Callback;
