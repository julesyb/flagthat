-- rls_auto_enable runs from the ensure_rls event trigger as its owner.
-- Nobody needs to call it through the API, so only the owner keeps EXECUTE.
-- (Shared knowthat.app project; applied 2026-12-02.)
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
