/**
 * config.js — CDA Panthers Track & XC
 * =====================================================
 * HEAD COACH: Edit this file to update passwords,
 * season labels, and coach-group assignments.
 *
 * After editing: commit & push to GitHub to save changes.
 * GitHub Pages will update within ~1 minute.
 *
 * NETLIFY MIGRATION NOTE:
 * When you move to Netlify, replace the passwords object
 * with Netlify Identity tokens. The rest of this config
 * (coaches, season) stays the same.
 * =====================================================
 */

const CONFIG = {

  // ── Passwords ────────────────────────────────────
  // Change these each season. Share only with athletes/parents.
  // These are visible in browser source — suitable for low-stakes
  // access control (schedule/workout info). Upgrade to Netlify
  // Identity for anything sensitive.
  passwords: {
    track: "Track@2026",
    xc:    "CC@2026",
    admin: "Panther@Admin2026"   // Head Coach admin tool password
  },

  // ── Season Label ─────────────────────────────────
  season: {
    label: "Spring 2026",
    year:  "2026"
  },

  // ── Coach → Group Assignments ─────────────────────
  // Used by Admin Tool and displayed on group pages.
  coaches: {
    headCoach: "Head Coach",

    // Track & Field groups
    track: {
      sprinters:          "Assistant Coach",
      hurdlers:           "Assistant Coach",
      jumpers:            "Assistant Coach",
      throwers:           "Assistant Coach",
      distance:           "Assistant Coach",
      returnToPlay:       "Head Coach",
      individualWorkouts: "Head Coach"
    },

    // Cross Country groups
    xc: {
      boysVarsity:        "Assistant Coach",
      boysJV:             "Assistant Coach",
      girlsVarsity:       "Assistant Coach",
      girlsJV:            "Assistant Coach",
      development:        "Assistant Coach",
      returnToPlay:       "Head Coach",
      individualWorkouts: "Head Coach"
    },

    // Shared programs
    shared: {
      strength:  "Head Coach",
      winter:    "Head Coach",
      summer:    "Head Coach"
    }
  },

  // ── School Info ───────────────────────────────────
  school: {
    name:    "Coeur d'Alene Charter Academy",
    mascot:  "Panthers",
    colors:  { primary: "#1a2755", accent: "#c8102e" }
  }
};