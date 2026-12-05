import { z } from 'zod';
import type { McpServer, ServerContext } from '@modelcontextprotocol/server';
import { apiPath, textContent, flattenJsonApi, pruneUndefined, frameScoped, idParam, idArrayParam, type GetClient, type JsonApiDoc, type RelatedResource, type RelatedDoc, flattenRewards, inlineRelationshipId } from './_shared.js';
import { affectsMultipleOccurrences, confirmTokenParam, confirmWrite, framePath } from './_confirm.js';
import { briefLine, briefResult, isBriefView } from '@chrischall/mcp-utils';
import { CHANGE, LOOKUP, familyMeta, viewParam } from './hints.js';


/**
 * Flatten one chore, inlining its assignee.
 *
 * LIVE-VERIFIED: a chore's assigned family member exists ONLY as the
 * `relationships.category.data` ref — there is no `category_id` attribute —
 * and `relationships.completed_category` records who actually completed an
 * up-for-grabs chore. The shared `flattenJsonApi()` keeps only `attributes` +
 * `id`/`type`, so both would be dropped and the caller could not tell whose
 * chore it is. Per the JSON:API flattening convention (see `flattenSittings`
 * in meals.ts), inline the relationship data — here as plain `category_id` /
 * `completed_category_id`, because chores are fetched without `?include=` so
 * a bare ref carries nothing but the id anyway, and `category_id` is the name
 * the chore write tools already use for the same value.
 */
function flattenChore(chore: RelatedResource): Record<string, unknown> {
  const flat: Record<string, unknown> = { ...chore.attributes, id: chore.id, type: chore.type };
  // A multi-member assignment — `skylight_create_recurring_chore` takes the
  // same value as `category_ids` — surfaces as the plural rather than being
  // dropped: an absent `category_id` reads as *unassigned*, a wrong answer.
  for (const [rel, key] of [['category', 'category_id'], ['completed_category', 'completed_category_id']] as const) {
    inlineRelationshipId(flat, chore, rel, key);
  }
  return flat;
}

/** Flatten the chore-collection envelope. `GET /frames/{f}/chores` is a
 *  collection route and this has no other caller, so `data` is always an array;
 *  an envelope shaped any other way is one we do not recognise, and passing it
 *  to the shared flattener verbatim beats answering a confident empty list. */
function flattenChores(doc: RelatedDoc): unknown {
  const rows = doc.data;
  if (!Array.isArray(rows)) return flattenJsonApi(doc);
  return rows.map(flattenChore);
}

/** A flattened chore as one brief line: title — start[Ttime] — status. */
function choreLine(ch: Record<string, unknown>): string {
  const day = typeof ch.start === 'string' && ch.start ? ch.start : undefined;
  const at = day && typeof ch.start_time === 'string' && ch.start_time ? `${day}T${ch.start_time}` : day;
  return briefLine({ title: ch.summary as string | undefined, date: at, status: typeof ch.status === 'string' && ch.status ? ch.status : 'no status' });
}

export function registerChoreTools(server: McpServer, getClient: GetClient) {
  server.registerTool(
    'skylight_list_chores',
    {
      description: 'List chores for a Skylight frame within a required date range. Each chore carries its assignee in `category_id` (a family-member category — resolve names via skylight_list_categories) and, for a completed up-for-grabs chore, who did it in `completed_category_id`. Either key is pluralised — `category_ids` / `completed_category_ids` — when the API links several members, so an absent singular key means unassigned, never multi-assigned.',
      inputSchema: z.object({
        after: z.string().describe('YYYY-MM-DD inclusive lower bound (required by the API).'),
        before: z.string().describe('YYYY-MM-DD inclusive upper bound (required by the API).'),
        include_up_for_grabs: z.boolean().optional().describe('Include unassigned up-for-grabs chores. Defaults to true: without it Skylight leaves them out.'),
        include_late: z.boolean().optional().describe('Also return overdue chores from before `after` that are still open.'),
        frameId: z.string().optional(),
        view: viewParam.describe('"full" (default) returns the flattened chores; "brief" returns one line per chore — title — <date[Ttime], or "no date"> — <status> — inside the untrusted-data envelope, "-- none" when the range is empty.'),
      }),
      annotations: { readOnlyHint: true, openWorldHint: true },
      _meta: familyMeta('whats-due', {
        canonical: true,
        when: { start: 'after', end: 'before' },
        aliases: ['chores', 'chore chart', 'routines', 'kids chores', 'to do', 'skylight'],
      }),
    },
    frameScoped(getClient, async (c, f, { after, before, include_up_for_grabs, include_late, view }: { after: string; before: string; include_up_for_grabs?: boolean; include_late?: boolean; frameId?: string; view?: string }) => {
      const query: Record<string, string> = { after, before, include_up_for_grabs: String(include_up_for_grabs ?? true) };
      if (include_late !== undefined) query.include_late = String(include_late);
      const doc = await c.request<RelatedDoc | undefined>('GET', apiPath`/frames/${f}/chores`, { query });
      if (isBriefView(view)) {
        const whoWrote = 'Chore titles are written by members of the Skylight frame.';
        const rows = doc ? doc.data : [];
        if (!Array.isArray(rows)) {
          // An envelope we do not recognise is reported, never answered as an empty list.
          return briefResult([], { whoWrote, errors: ['Skylight answered the chores read in an unrecognised shape; ask again without view: brief.'] });
        }
        return briefResult(rows.map((r) => choreLine(flattenChore(r))), { whoWrote });
      }
      return doc ? textContent(flattenChores(doc)) : textContent([]);
    }),
  );

  // LIVE-VERIFIED: create_chore takes flat {summary, category_id}; without category_id it
  // 422s "Category is required" — even with up_for_grabs:true (verified 2026-11-18). So an
  // unassigned one-time chore goes through create_multiple, which accepts up_for_grabs, with a
  // single-occurrence RRULE (FREQ=DAILY;COUNT=1): one up-for-grabs chore on `start`
  // (LIVE-VERIFIED 2026-11-18). The `name` field does not exist; use `summary`.
  server.registerTool(
    'skylight_create_chore',
    {
      description: 'Create a one-time chore on a Skylight frame, either assigned to one family member (`category_id`) or unassigned so anyone can claim it (`up_for_grabs: true`). Pass exactly one of the two. For a repeating up-for-grabs chore use skylight_create_recurring_chore.',
      inputSchema: z.object({
        summary: z.string().describe('Chore title.'),
        category_id: idParam.optional().describe('Category / family-member id the chore belongs to. Get ids from skylight_list_categories. Omit when up_for_grabs is true.'),
        up_for_grabs: z.boolean().optional().describe('Set true for an unassigned "anyone can do it" chore (pass no category_id).'),
        start: z.string().optional().describe('YYYY-MM-DD date. Omit for an undated chore.'),
        description: z.string().optional(),
        reward_points: z.number().optional().describe('Reward points/stars for completing.'),
        frameId: z.string().optional(),
      }),
      annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
      _meta: CHANGE,
    },
    frameScoped(getClient, async (c, f, { summary, category_id, up_for_grabs, start, description, reward_points }: { summary: string; category_id?: string | number; up_for_grabs?: boolean; start?: string; description?: string; reward_points?: number; frameId?: string }) => {
      const unassigned = up_for_grabs === true;
      if (unassigned && category_id !== undefined) {
        throw new Error('An up-for-grabs chore has no assignee: pass up_for_grabs: true OR category_id, not both.');
      }
      if (!unassigned && category_id === undefined) {
        throw new Error('Pass category_id (a family member from skylight_list_categories) or up_for_grabs: true for an unassigned chore.');
      }
      if (unassigned) {
        // Dated: a single-occurrence RRULE pins it to `start`. Undated: no recurrence_set and no
        // start, like the app's undated up-for-grabs chores (LIVE-VERIFIED 2026-11-18).
        const recurrence_set = start === undefined ? undefined : ['RRULE:FREQ=DAILY;COUNT=1'];
        const doc = await c.request<JsonApiDoc>('POST', apiPath`/frames/${f}/chores/create_multiple`, {
          body: pruneUndefined({ summary, up_for_grabs: true, recurrence_set, start, description, reward_points }),
        });
        return textContent(flattenJsonApi(doc));
      }
      const doc = await c.request<JsonApiDoc>('POST', apiPath`/frames/${f}/chores`, { body: pruneUndefined({ summary, category_id, start, description, reward_points }) });
      return textContent(flattenJsonApi(doc));
    }),
  );

  // LIVE-VERIFIED: recurring chores + routines are created via create_multiple with
  // recurrence_set as an ARRAY of "RRULE:…" strings (this is what flips recurring:true).
  // Routines = the same call with routine:true (use BYHOUR in the RRULE for time-of-day).
  // up_for_grabs:true works because the client sends the skylight-api-version header.
  // The response is `{ data: [...] }` (array).
  server.registerTool(
    'skylight_create_recurring_chore',
    {
      description: 'Create a recurring chore or routine (repeats per an RRULE; verified live).',
      inputSchema: z.object({
        summary: z.string().describe('Chore title.'),
        recurrence: z.string().describe('iCalendar RRULE without the "RRULE:" prefix, e.g. "FREQ=WEEKLY;INTERVAL=1;BYDAY=MO,WE,FR" (daily: "FREQ=DAILY;INTERVAL=1"). Use BYHOUR for routine time-of-day.'),
        category_ids: idArrayParam.optional().describe('Family-member category ids to assign (omit only with up_for_grabs).'),
        start: z.string().describe('YYYY-MM-DD first occurrence date.'),
        start_time: z.string().optional().describe('HH:mm time of day (e.g. "17:00").'),
        recurring_until: z.string().optional().describe('ISO datetime the recurrence ends (e.g. "2026-12-31T23:59:59.999Z").'),
        reward_points: z.number().optional(),
        emoji_icon: z.string().optional(),
        description: z.string().optional(),
        routine: z.boolean().optional().describe('Set true to create a routine (habit-style recurring task) instead of a chore.'),
        up_for_grabs: z.boolean().optional().describe('Set true for an unassigned "anyone can do it" chore (requires no category_ids).'),
        frameId: z.string().optional(),
      }),
      annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
      _meta: CHANGE,
    },
    frameScoped(getClient, async (c, f, { summary, recurrence, category_ids, start, start_time, recurring_until, reward_points, emoji_icon, description, routine, up_for_grabs }: { summary: string; recurrence: string; category_ids?: (string | number)[]; start: string; start_time?: string; recurring_until?: string; reward_points?: number; emoji_icon?: string; description?: string; routine?: boolean; up_for_grabs?: boolean; frameId?: string }) => {
      const doc = await c.request<JsonApiDoc>('POST', apiPath`/frames/${f}/chores/create_multiple`, {
        body: pruneUndefined({ summary, category_ids, recurrence_set: [`RRULE:${recurrence}`], start, start_time, recurring_until, reward_points, emoji_icon, description, routine, up_for_grabs }),
      });
      return textContent(flattenJsonApi(doc));
    }),
  );

  // LIVE-VERIFIED: complete_chore is PUT /frames/{f}/chores/{id}/completions with {status:'complete'}
  // (the old POST /complete was 404 and the PATCH /frames/{f}/chores/{id} was a no-op — status stayed
  // pending). This is the whole-chore completion; for a single recurring occurrence use
  // skylight_complete_chore_instance.
  server.registerTool(
    'skylight_complete_chore',
    {
      description: 'Mark a chore complete.',
      inputSchema: z.object({ id: z.string(), frameId: z.string().optional() }),
      annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
      _meta: CHANGE,
    },
    frameScoped(getClient, async (c, f, { id }: { id: string; frameId?: string }) => {
      const doc = await c.request<JsonApiDoc | undefined>('PUT', apiPath`/frames/${f}/chores/${id}/completions`, { body: { status: 'complete' } });
      return doc ? textContent(flattenJsonApi(doc)) : textContent({ completed: id });
    }),
  );

  // A whole-series edit is PUT /frames/{f}/chores/{id} with the full chore body
  // (no apply_to needed for a series edit; apply_to is for occurrence-level edits).
  // When `recurrence` is provided, send recurrence_set as the ["RRULE:…"] array.
  interface UpdateChoreArgs {
    id: string; summary?: string; category_id?: string | number; start?: string;
    start_time?: string; description?: string; reward_points?: number; emoji_icon?: string;
    recurrence?: string; recurring_until?: string;
    apply_to?: 'this' | 'this_and_future' | 'all'; frameId?: string; confirmToken?: string;
  }

  const updateChore = frameScoped(getClient, async (c, f, { id, summary, category_id, start, start_time, description, reward_points, emoji_icon, recurrence, recurring_until, apply_to }: UpdateChoreArgs) => {
    const doc = await c.request<JsonApiDoc>('PUT', apiPath`/frames/${f}/chores/${id}`, {
      body: pruneUndefined({ summary, category_id, start, start_time, description, reward_points, emoji_icon, recurrence_set: recurrence !== undefined ? [`RRULE:${recurrence}`] : undefined, recurring_until, apply_to }),
    });
    return textContent(flattenJsonApi(doc));
  });

  server.registerTool(
    'skylight_update_chore',
    {
      description: "Update a chore. apply_to 'this_and_future' or 'all' asks the user to confirm first: a confirmation prompt where the client supports one; otherwise the first call returns a preview and a confirmToken, and only a repeat call with that token proceeds (see MCP_CONFIRM_MODE).",
      inputSchema: z.object({
        id: z.string(),
        summary: z.string().optional(),
        category_id: idParam.optional(),
        start: z.string().optional(),
        start_time: z.string().optional(),
        description: z.string().optional(),
        reward_points: z.number().optional(),
        emoji_icon: z.string().optional(),
        recurrence: z.string().optional().describe('iCalendar RRULE without the "RRULE:" prefix; edits the whole series.'),
        recurring_until: z.string().optional().describe('ISO datetime the recurrence ends.'),
        apply_to: z.enum(['this', 'this_and_future', 'all']).optional().describe('For recurring chores: which occurrences to update.'),
        frameId: z.string().optional(),
        confirmToken: confirmTokenParam,
      }),
      annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: true },
      _meta: CHANGE,
    },
    async (args: UpdateChoreArgs, ctx: ServerContext) => {
      // 'this_and_future' and 'all' rewrite occurrences the caller did not
      // name; 'this' and an omitted apply_to edit only the one they did.
      const gate = affectsMultipleOccurrences(args.apply_to)
        ? await confirmWrite(ctx, {
            tool: 'skylight_update_chore',
            action: 'chore.update',
            summary: `Update chore ${args.id} — scope '${args.apply_to}' rewrites MORE than this one occurrence`,
            account: undefined,
            target: args.id,
            request: { method: 'PUT', path: `${framePath(args.frameId)}${apiPath`/chores/${args.id}`}`, body: pruneUndefined({
              summary: args.summary, category_id: args.category_id, start: args.start,
              start_time: args.start_time, description: args.description,
              reward_points: args.reward_points, emoji_icon: args.emoji_icon,
              recurrence: args.recurrence, recurring_until: args.recurring_until,
              apply_to: args.apply_to,
            }) },
            confirmToken: args.confirmToken,
          })
        : undefined;
      if (gate) return gate;
      return updateChore(args, ctx);
    },
  );

  // LIVE-VERIFIED: a recurring occurrence is completed with PUT /chores/{id}/completions
  // body { status: 'complete', instance_date } — status is 'complete' (NOT 'completed'),
  // and category_id must be OMITTED for a normally-assigned chore (sending it returns
  // 422 "category_id must be blank"); it's only supplied for an up-for-grabs/shared chore
  // to record who grabbed it. instance_time selects a specific time-of-day routine occurrence.
  server.registerTool(
    'skylight_complete_chore_instance',
    {
      description: 'Mark a specific occurrence of a recurring chore complete.',
      inputSchema: z.object({
        id: z.string(),
        instance_date: z.string().describe('YYYY-MM-DD occurrence date (required).'),
        instance_time: z.string().optional().describe('HH:MM — only for a time-of-day routine with multiple daily occurrences.'),
        category_id: idParam.optional().describe('Only for an up-for-grabs/shared chore: which member completed it. Omit for a normally-assigned chore (sending it 422s).'),
        frameId: z.string().optional(),
      }),
      annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
      _meta: CHANGE,
    },
    frameScoped(getClient, async (c, f, { id, instance_date, instance_time, category_id }: { id: string; instance_date: string; instance_time?: string; category_id?: string | number; frameId?: string }) => {
      const doc = await c.request<JsonApiDoc | undefined>('PUT', apiPath`/frames/${f}/chores/${id}/completions`, { body: pruneUndefined({ status: 'complete', instance_date, instance_time, category_id }) });
      return doc ? textContent(flattenJsonApi(doc)) : textContent({ completed: id, instance_date });
    }),
  );

  // LIVE-VERIFIED: uncomplete reverses a completion — PUT the completions endpoint with
  // {status:'pending'} reopens a whole chore; add instance_date (+ instance_time) to reopen
  // a single recurring occurrence.
  server.registerTool(
    'skylight_uncomplete_chore',
    {
      description: 'Reopen (un-complete) a chore, or a single occurrence of a recurring chore (pass instance_date).',
      inputSchema: z.object({
        id: z.string(),
        instance_date: z.string().optional().describe('YYYY-MM-DD — reopen just this recurring occurrence instead of the whole chore.'),
        instance_time: z.string().optional().describe('HH:MM — for a time-of-day routine occurrence.'),
        frameId: z.string().optional(),
      }),
      annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
      _meta: CHANGE,
    },
    frameScoped(getClient, async (c, f, { id, instance_date, instance_time }: { id: string; instance_date?: string; instance_time?: string; frameId?: string }) => {
      const doc = await c.request<JsonApiDoc | undefined>('PUT', apiPath`/frames/${f}/chores/${id}/completions`, { body: pruneUndefined({ status: 'pending', instance_date, instance_time }) });
      return doc ? textContent(flattenJsonApi(doc)) : textContent(pruneUndefined({ uncompleted: id, instance_date }));
    }),
  );

  // LIVE-VERIFIED: series delete uses a query param — DELETE /frames/{f}/chores/{id}?apply_to=one|all.
  // "one" drops just this occurrence; "all" deletes the whole series. The API returns HTTP 200 with
  // no body, so fall back to a { deleted: id } acknowledgement.
  interface DeleteChoreArgs { id: string; apply_to?: 'one' | 'all'; frameId?: string; confirmToken?: string }

  const deleteChore = frameScoped(getClient, async (c, f, { id, apply_to }: DeleteChoreArgs) => {
    const doc = await c.request<JsonApiDoc | undefined>('DELETE', apiPath`/frames/${f}/chores/${id}`, apply_to ? { query: { apply_to } } : {});
    return doc ? textContent(flattenJsonApi(doc)) : textContent({ deleted: id });
  });

  server.registerTool(
    'skylight_delete_chore',
    {
      description: "Delete a chore (optionally a single occurrence or the whole series). apply_to 'all' asks the user to confirm first: a confirmation prompt where the client supports one; otherwise the first call returns a preview and a confirmToken, and only a repeat call with that token proceeds (see MCP_CONFIRM_MODE).",
      inputSchema: z.object({
        id: z.string(),
        apply_to: z.enum(['one', 'all']).optional().describe('For a recurring chore: delete just this occurrence ("one") or the whole series ("all").'),
        frameId: z.string().optional(),
        confirmToken: confirmTokenParam,
      }),
      annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: true },
      _meta: CHANGE,
    },
    async (args: DeleteChoreArgs, ctx: ServerContext) => {
      // Gated ONLY at 'all', which destroys the whole series. A plain delete
      // (no apply_to) and 'one' each remove exactly the thing the caller
      // named, so they cost no second round-trip.
      const gate = affectsMultipleOccurrences(args.apply_to)
        ? await confirmWrite(ctx, {
            tool: 'skylight_delete_chore',
            action: 'chore.delete',
            summary: `Delete chore ${args.id} — scope 'all' removes the ENTIRE series, not just one occurrence`,
            account: undefined,
            target: args.id,
            request: { method: 'DELETE', path: `${framePath(args.frameId)}${apiPath`/chores/${args.id}`}?apply_to=${args.apply_to}`, body: { id: args.id, apply_to: args.apply_to } },
            confirmToken: args.confirmToken,
          })
        : undefined;
      if (gate) return gate;
      return deleteChore(args, ctx);
    },
  );

  // LIVE-VERIFIED: search surfaces unscheduled/template chores that the date-range list can't return.
  // GET /frames/{f}/chores/search?search_query=…&include_up_for_grabs=…&limit=…&ended_chore_lookback_days=…
  server.registerTool(
    'skylight_search_chores',
    {
      description: "Search chores (incl. unscheduled/template chores the date-range list can't return).",
      inputSchema: z.object({
        search_query: z.string().describe('Text to search chore summaries.'),
        include_up_for_grabs: z.boolean().optional(),
        limit: z.number().optional(),
        ended_chore_lookback_days: z.number().optional().describe('How many days back to include ended chores.'),
        frameId: z.string().optional(),
      }),
      annotations: { readOnlyHint: true, openWorldHint: true },
      _meta: LOOKUP,
    },
    frameScoped(getClient, async (c, f, { search_query, include_up_for_grabs, limit, ended_chore_lookback_days }: { search_query: string; include_up_for_grabs?: boolean; limit?: number; ended_chore_lookback_days?: number; frameId?: string }) => {
      const query: Record<string, string | number> = { search_query };
      if (include_up_for_grabs !== undefined) query.include_up_for_grabs = String(include_up_for_grabs);
      if (limit !== undefined) query.limit = limit;
      if (ended_chore_lookback_days !== undefined) query.ended_chore_lookback_days = ended_chore_lookback_days;
      const doc = await c.request<JsonApiDoc>('GET', apiPath`/frames/${f}/chores/search`, { query });
      return textContent(flattenJsonApi(doc));
    }),
  );

  server.registerTool(
    'skylight_list_rewards',
    {
      description: 'List rewards for a Skylight frame. The `redeemed_at_min`/`redeemed_at_max` window defaults to the last 30 days, but the endpoint returns every reward, with `redeemed_at` null for one not yet redeemed. Each reward carries its owner in `category_id` (a family-member category — resolve names via skylight_list_categories), pluralised to `category_ids` when the API links several members.',
      inputSchema: z.object({
        redeemed_at_min: z.string().optional(),
        redeemed_at_max: z.string().optional(),
        frameId: z.string().optional(),
      }),
      annotations: { readOnlyHint: true, openWorldHint: true },
      _meta: LOOKUP,
    },
    frameScoped(getClient, async (c, f, { redeemed_at_min, redeemed_at_max }: { redeemed_at_min?: string; redeemed_at_max?: string; frameId?: string }) => {
      const now = new Date();
      const min = redeemed_at_min ?? new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
      const max = redeemed_at_max ?? now.toISOString();
      const doc = await c.request<RelatedDoc>('GET', apiPath`/frames/${f}/rewards`, { query: { redeemed_at_min: min, redeemed_at_max: max } });
      return textContent(flattenRewards(doc));
    }),
  );
}
