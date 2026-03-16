/**
 * LinkedIn MCP Tools
 *
 * Tools for searching leads, getting profiles, and researching companies
 * via the LinkedIn REST API using standard OAuth 2.0 bearer tokens.
 *
 * Works with a regular LinkedIn developer token — NO SNAP partnership required.
 * Uses the standard /v2 REST endpoints available to any registered LinkedIn app
 * with the appropriate OAuth scopes (r_liteprofile, r_organization_social, etc.).
 *
 * Supported endpoints:
 *   - /v2/me (authenticated user profile)
 *   - /v2/people (profile lookup by ID or vanity name)
 *   - /v2/organizationAcls (companies the user is admin of)
 *   - /v2/organizations (company lookup by ID)
 *   - /v2/organizationPageStatistics (company analytics)
 *   - /v2/search/dash/companySearch (company search — Marketing API)
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
export declare function registerLinkedInTools(server: McpServer): void;
export declare function isLinkedInConfigured(): boolean;
//# sourceMappingURL=linkedin-tools.d.ts.map