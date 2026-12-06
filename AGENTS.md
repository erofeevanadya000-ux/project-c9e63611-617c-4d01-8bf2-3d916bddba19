<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Images live as real files in src/assets (not Lovable CDN pointers): the site is deployed to Vercel, where /__l5e asset URLs don't resolve.
- Site content is stored in a singleton settings row; public SSR reads use a publishable-key server function, while edits require authenticated admin role checks and RLS.
- Admin access is assigned explicitly in user_roles, never to the first signup or from editable metadata; keep /admin under the authenticated layout and direct the footer entry to public /auth, never directly to the protected editor.
- Uploaded photos use private Storage with anonymous reads limited to the published photo; resolve short-lived browser-reachable signed URLs on reads. Bundled defaults remain real src/assets files for Vercel.

- Username-only admin auth maps normalized handles to synthetic emails; public signup stays disabled, profiles store unique handles, and accounts/roles are provisioned only through trusted administrative operations.
- Test site-setting handler authorization with controlled role responses while retaining production auth middleware; this checks role denial and write failures independently of live credentials.
