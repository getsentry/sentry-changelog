import { MessagePage } from "@/client/components/messagePage";
import { ButtonLink } from "@/client/components/ui/button";

export default function NotFound() {
  return (
    <MessagePage
      action={<ButtonLink href="/changelog/">See the changelog</ButtonLink>}
      title="Not found"
    >
      We couldn’t find the page you were looking for.
    </MessagePage>
  );
}
