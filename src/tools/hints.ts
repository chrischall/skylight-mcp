import { briefViewParam } from '@chrischall/mcp-utils';
import { mintMeta } from '@chrischall/mcp-utils/mint';

/**
 * Context-group hints, published on each tool as `_meta.mint` (mcp-host's
 * context-groups contract, vocabulary from `@chrischall/mcp-utils/mint`).
 * Inert data: a host that does not read them sees an extra `_meta` key and
 * nothing else.
 *
 * Skylight has no `subject`: its event and chore reads cannot be filtered by
 * family member, and the frame is the whole household.
 */
export const familyMeta = mintMeta('family');

/** A read that is not a group answer. */
export const LOOKUP = familyMeta('lookup');
/** A write that edits the frame's own data. */
export const CHANGE = familyMeta('change');
/** A write that reaches another person (an invite, a comment, a posted photo). */
export const SEND = familyMeta('send');

/**
 * The `view` argument a canonical read takes: `full` (the default) or the
 * context-groups `brief` rung. Each tool re-describes it with its own line shape.
 */
export const viewParam = briefViewParam(['full']);
