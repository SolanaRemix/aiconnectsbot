-- Bind an empty bot username to the existing public bot. Non-empty values are left alone.
insert into site_settings (key, value)
values ('bot_username', 'AiConnectsBot')
on conflict (key) do update
set value = excluded.value, updated_at = now()
where site_settings.value = '';
