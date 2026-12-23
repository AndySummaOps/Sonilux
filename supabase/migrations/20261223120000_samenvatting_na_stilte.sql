-- Rik krijgt een samenvatting als een klant 15 minuten niet meer reageert,
-- ook als die de aanvraag niet heeft bevestigd.
--
-- summary_due_at: wanneer de samenvatting weg moet (leeg = niets te melden).
-- bot_state: wat de bot tot nu toe weet (samenvatting, aanvraag, prijsvraag).

create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

alter table public.conversations
  add column summary_due_at timestamptz,
  add column bot_state jsonb;

create index conversations_summary_due_at_idx
  on public.conversations (summary_due_at) where summary_due_at is not null;

comment on column public.conversations.summary_due_at is 'Moment waarop Rik een samenvatting krijgt; schuift op bij elk klantbericht.';
comment on column public.conversations.bot_state is 'Laatste stand van de bot: summary, request, asked_price, confirmed.';

-- Roept de Edge Function alleen aan als er echt iets te versturen is. Geen
-- sleutel nodig: de aanroep verstuurt alleen wat op dat moment toch al weg moet.
select cron.schedule(
  'whatsapp-samenvattingen',
  '* * * * *',
  $$
  select net.http_post(
    url := 'https://fbcwvwukdeqowtcuzrgn.supabase.co/functions/v1/whatsapp-webhook-meta?job=summaries',
    body := '{}'::jsonb,
    timeout_milliseconds := 30000
  )
  where exists (select 1 from public.conversations where summary_due_at <= now());
  $$
);
