// The site's 404 page: its /404 route (src/routes/404/index.tsx; each locale's) renders it with its tags.
import { PageRoute } from "@/deframer/route";
import Template from "@/layouts/template";
import NotFoundPage from "@/views/not-found";

export default function NotFound() {
  return (
    <PageRoute routeId="/404">
      <Template>
        <NotFoundPage />
      </Template>
    </PageRoute>
  );
}
