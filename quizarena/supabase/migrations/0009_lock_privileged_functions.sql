-- Supabase grants EXECUTE to anon/authenticated by default, so revoking
-- from PUBLIC alone leaves these SECURITY DEFINER functions callable by users.
revoke execute on function public.activate_pro_subscription(uuid, integer, text) from public, anon, authenticated;
revoke execute on function public.expire_overdue_subscriptions() from public, anon, authenticated;
grant execute on function public.activate_pro_subscription(uuid, integer, text) to service_role;
grant execute on function public.expire_overdue_subscriptions() to service_role;
