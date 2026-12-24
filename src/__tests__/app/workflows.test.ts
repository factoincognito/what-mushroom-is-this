/**
 * @jest-environment node
 *
 * The project's workflows (.github/workflows). What the PR flow asks for, such as the claim, the
 * description, the review and the changelog line, is checked at the merge by the product office's
 * tools/pr/merge-pr.sh, so no workflow here reminds anyone of it on a pull request
 * (product-office PO-242).
 */
import { fs, PROJECT_ROOT, path } from "../../testing/projectFiles";

const WORKFLOWS = path.join(PROJECT_ROOT, ".github", "workflows");

/**
 * A line that asks for the right to write to pull requests or issues, which a comment needs, at the
 * top of a workflow or in one of its jobs. A line that is commented out asks for nothing.
 */
const ASKS_TO_COMMENT =
  /^[^#\n]*(?:\b(?:pull-requests|issues)["']?\s*:\s*["']?write\b|\bpermissions["']?\s*:\s*["']?write-all\b)/m;

describe("the workflows and the PR flow", () => {
  test("no workflow asks for the right to comment on a pull request", () => {
    const files = fs.readdirSync(WORKFLOWS);
    const asking = files.filter((file) =>
      ASKS_TO_COMMENT.test(fs.readFileSync(path.join(WORKFLOWS, file), "utf8")),
    );

    expect(files).toContain("ci.yml");
    expect(asking).toEqual([]);
  });

  test.each([
    "    permissions:\n      pull-requests: write\n",
    "permissions: { issues: write }\n",
    'permissions:\n  "pull-requests" : "write"\n',
    "permissions: write-all\n",
  ])("takes %j as asking for it", (text) => {
    expect(ASKS_TO_COMMENT.test(text)).toBe(true);
  });

  test.each([
    "permissions:\n  pull-requests: read\n  contents: write\n",
    "permissions: read-all\n",
    "# permissions: write-all\n",
  ])("does not take %j as asking for it", (text) => {
    expect(ASKS_TO_COMMENT.test(text)).toBe(false);
  });
});
