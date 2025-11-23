import { usePage } from "@inertiajs/react";

const useRoutes = () => {
  const { routes } = usePage().props;

  const buildPath = (routeName, params = {}, query) => {
    const route = routes[routeName];

    if (!route) {
      console.error(`Route "${routeName}" not found. Available routes:`, Object.keys(routes));
      return '#';
    }

    let path = route.template;

    route.params.forEach((param) => {
      const value = params[param];
      if (value === undefined) {
        console.warn(`Missing required parameter "${param}" for route "${routeName}"`);
        return;
      }
      path = path.replace(`:${param}`, String(value));
    });

    if (query) {
      const queryString = new URLSearchParams(
        Object.entries(query)
          .filter(([_, value]) => value != null && value !== '')
          .map(([key, value]) => [key, String(value)])
      ).toString();

      if (queryString) path += `?${queryString}`;
    }

    return path;
  }

  const helpers = {};
  Object.keys(routes).forEach((name) => {
    helpers[name] = (params = {}, query) => buildPath(name, params, query);
  })

  return helpers;
}

export default useRoutes;
