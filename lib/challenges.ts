import type { Challenge, ChallengeCheck, FileMap } from "@/lib/types"

export type CheckResult = { check: ChallengeCheck; passed: boolean }

function runCheck(check: ChallengeCheck, files: FileMap): boolean {
  const content = files[check.file]
  if (content === undefined) return false

  if (check.kind === "regex") {
    try {
      return new RegExp(check.pattern, check.flags ?? "i").test(content)
    } catch {
      return false
    }
  }

  // `selector`: o HTML é interpretado com DOMParser, sem executar scripts.
  const doc = new DOMParser().parseFromString(content, "text/html")
  let elements: Element[] = []
  try {
    elements = Array.from(doc.querySelectorAll(check.selector))
  } catch {
    return false
  }
  if (!check.text) return elements.length > 0
  const expected = normalize(check.text)
  return elements.some((element) => normalize(element.textContent ?? "").includes(expected))
}

function normalize(text: string) {
  return text.replace(/\s+/g, " ").trim().toLowerCase()
}

export function evaluateChallenge(challenge: Challenge, files: FileMap): CheckResult[] {
  return challenge.checks.map((check) => ({ check, passed: runCheck(check, files) }))
}
