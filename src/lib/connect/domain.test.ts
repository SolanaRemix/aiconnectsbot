import assert from "node:assert/strict";
import test from "node:test";
import {
  ageFromDob,
  can,
  isEligible,
  pairKey,
  rankCandidates,
  reviewReasons,
  validateDisplayName,
  validateDob,
  type Candidate,
  type Seeker,
} from "./domain.ts";

const seeker: Seeker = {
  interests: ["Music", "Travel"],
  languages: ["English"],
  intentions: ["dating"],
  country: "Portugal",
  city: "Lisbon",
  gender: "woman",
  lookingFor: ["man"],
  geoMode: "anywhere",
  ageMin: 18,
  ageMax: 99,
  requireSharedLanguage: false,
};

function candidate(patch: Partial<Candidate>): Candidate {
  return {
    userId: "u",
    interests: ["Music"],
    languages: ["English"],
    intentions: ["dating"],
    country: "Japan",
    city: "Osaka",
    gender: "man",
    lookingFor: ["woman"],
    age: 30,
    isPractice: false,
    boosted: false,
    ...patch,
  };
}

test("age rejects minors and impossible dates", () => {
  assert.equal(ageFromDob("2015-01-01", new Date("2026-11-28T00:00:00Z")), 11);
  assert.equal(validateDob("2015-01-01", new Date("2026-11-28T00:00:00Z")), "GODS CONNECT is for adults 18 and older.");
  assert.equal(ageFromDob("1998-02-29", new Date("2026-11-28T00:00:00Z")), null);
  assert.equal(ageFromDob("1997-04-12", new Date("2026-11-28T00:00:00Z")), 29);
});

test("eligibility is mutual and non-discriminatory beyond stated preferences", () => {
  assert.equal(isEligible(seeker, candidate({})), true);
  assert.equal(isEligible(seeker, candidate({ gender: "woman" })), false);
  assert.equal(isEligible(seeker, candidate({ lookingFor: ["man"] })), false);
  assert.equal(isEligible(seeker, candidate({ age: 17 })), false);
  assert.equal(isEligible({ ...seeker, geoMode: "country" }, candidate({ country: "Japan" })), false);
  assert.equal(
    isEligible({ ...seeker, requireSharedLanguage: true }, candidate({ languages: ["Japanese"] })),
    false,
  );
});

test("ranking prefers shared interests and real members over practice profiles", () => {
  const ranked = rankCandidates(seeker, [
    candidate({ userId: "practice", isPractice: true, interests: ["Music", "Travel"] }),
    candidate({ userId: "real", interests: ["Music", "Travel"], country: "Portugal", city: "Lisbon" }),
    candidate({ userId: "other", interests: [] }),
  ]);
  assert.deepEqual(
    ranked.map((item) => item.userId),
    ["real", "practice", "other"],
  );
});

test("pair keys are canonical and block self matches", () => {
  assert.deepEqual(pairKey("b", "a"), ["a", "b"]);
  assert.equal(pairKey("a", "a"), null);
});

test("permissions keep payments away from moderators and support", () => {
  assert.equal(can("moderator", "edit_plans"), false);
  assert.equal(can("moderator", "moderate"), true);
  assert.equal(can("support", "view_payments"), false);
  assert.equal(can("support", "reply_support"), true);
  assert.equal(can("analyst", "view_users"), false);
  assert.equal(can("owner", "refund"), true);
  assert.equal(can(null, "view_metrics"), false);
});

test("text review flags contact grabs without inferring sensitive traits", () => {
  assert.ok(reviewReasons("message me https://example.com").includes("link"));
  assert.equal(reviewReasons("I like hiking and film").length, 0);
  assert.equal(validateDisplayName("Mara"), null);
  assert.ok(validateDisplayName("x"));
});
