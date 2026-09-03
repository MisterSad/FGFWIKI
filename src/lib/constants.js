/**
 * Global Constants for FGF WIKI & Guild Management Tool
 *
 * NOTE: The Discord invite URL must NEVER be replaced with a temporary link.
 * Always generate a permanent, never-expiring invite from Discord:
 * (Server Settings → Invites → Expire after: Never, Max uses: No limit).
 */
export const DISCORD_INVITE_URL = 'https://discord.gg/hpZ3TpKujf';

/**
 * Official FGF Guild Management Tool web application URL.
 */
export const GUILD_TOOL_URL = 'https://guildmanagement.vercel.app/';

/**
 * Official FGF WIKI administrator accounts.
 *
 * SECURITY: this list is purely cosmetic on the client — it only decides whether
 * moderation controls are rendered. The authoritative check lives in
 * `firestore.rules` (`isAdmin()`), which validates `request.auth.token.email`
 * server-side. Any change here MUST be mirrored in `firestore.rules`.
 */
export const ADMIN_EMAILS = [
    'fgfwiki@gmail.com',
    'fgfwiki@google.com',
    'fgfwiwi@gmail.com',
    'vieira.andre@proton.me'
];

/**
 * Whether an email belongs to an official administrator account.
 *
 * @param {string|null|undefined} email Raw email from the Firebase auth user.
 * @returns {boolean}
 */
export function isAdminEmail(email) {
    return ADMIN_EMAILS.includes((email || '').trim().toLowerCase());
}
