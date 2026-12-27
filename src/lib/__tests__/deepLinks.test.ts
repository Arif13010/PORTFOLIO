import test from "node:test";
import assert from "node:assert/strict";
import {
  buildDeepLinkSearch,
  buildShareableProjectUrl,
  parseDeepLink,
} from "../deepLinks.ts";

test("parses query deep links for projects and resume", () => {
  assert.deepEqual(parseDeepLink("?project=rigforge-ai", ""), {
    projectId: "rigforge-ai",
    resumeOpen: false,
  });
  assert.deepEqual(parseDeepLink("?project=pillsync", ""), {
    projectId: "pillsync",
    resumeOpen: false,
  });
  assert.deepEqual(parseDeepLink("?resume=1", ""), {
    projectId: null,
    resumeOpen: true,
  });
});

test("supports hash fallbacks without failing", () => {
  assert.deepEqual(parseDeepLink("", "#project=pillsync"), {
    projectId: "pillsync",
    resumeOpen: false,
  });
  assert.deepEqual(parseDeepLink("", "#resume"), {
    projectId: null,
    resumeOpen: true,
  });
});

test("builds canonical search and shareable URLs", () => {
  assert.equal(
    buildDeepLinkSearch({ projectId: "rigforge-ai", resumeOpen: false }),
    "?project=rigforge-ai"
  );
  assert.equal(
    buildDeepLinkSearch({ projectId: null, resumeOpen: true }),
    "?resume=1"
  );
  assert.equal(
    buildDeepLinkSearch({ projectId: null, resumeOpen: false }),
    ""
  );
  assert.equal(
    buildShareableProjectUrl(
      "https://portfolio.syedaafaqarif2021.workers.dev",
      "pillsync"
    ),
    "https://portfolio.syedaafaqarif2021.workers.dev/?project=pillsync"
  );
});
