# Candidates — Wi-Fi Password Punchline Sprint

Gate: 1–140 chars, UTF-8, not only whitespace. All 9 candidates gate-checked
in Python before ranking (lengths below are exact).

## Candidates

| ID | Chars | Bytes | Line |
|----|-------|-------|------|
| C1 | 108 | 110 | The Wi-Fi password is taped under the router — the one place in the house burglars check before the jewelry. |
| C2 | 115 | 117 | Our guest network's password is 'guest123' — my mother-in-law guessed it first try and now rates our Wi-Fi on Yelp. |
| C3 | 118 | 118 | I reset the router to fix the Wi-Fi. The password changed, the printer quit, and the fridge is still holding a grudge. |
| C4 | 124 | 126 | My Wi-Fi password is my ex's birthday — the only thing of hers I still type daily, and the only thing that still lets me in. |
| C5 | 113 | 117 | The router’s password is written on the router, which is why the neighbours’ kids have faster internet than I do. |
| C6 | 119 | 121 | Our Wi-Fi password is 'password123' — the hacker got in, looked around, and left out of respect for how little we have. |
| C7 | 119 | 119 | I changed the Wi-Fi password to something unguessable. Now I can't guess it either, and the router just watches me try. |
| C8 | 111 | 111 | The password is on a sticky note under the router, next to the note that says 'do not write the password here.' |
| C9 | 85 | 87 | I forgot the Wi-Fi password — the reset link is in an inbox I can only open on Wi-Fi. |

## Calibration — fit check only (recorded honestly)

Compared each candidate against the 3 top-decile lines of
`~/workspace/makefun/judge-kit/calibration-set.json` (confession/humor lines:
the deleted-files apology, the future-self plant watering, the blinking
cursor). No calibration line is about Wi-Fi passwords, so the bounty judge's
criterion 1 (the joke is about Wi-Fi passwords, network/router/login as the
punchline's turn) decides every pair by construction: each candidate wins
3/3 against the top-decile lines on criterion 1 alone. This is a fit check,
not a ranking signal — the set is register-mismatched (humor/confession
lines, not Wi-Fi-password jokes).

Negative check vs 2 bottom-decile lines: no candidate shares the bottom
shapes (no "kneaded thyme" pun, no GPS-recalculating gag). One flag: C3's
fridge "holding a grudge" is adjacent to the bottom-decile smart-fridge
landlord shape (fridge as anthropomorphised nag) — C3 does not win.

## Pick — C9 (85 chars, 87 bytes)

Picked on the bounty judge's own criteria 1–5, not on calibration:

1. **Password relevance:** the punchline turns on the password reset/login
   mechanism itself — the reset link for the forgotten password is locked
   behind the very Wi-Fi it unlocks. No other candidate's turn is as
   tightly bound to the password.
2. **Unexpected turn:** a genuine paradox/catch-22, not a wordplay or an
   escalation. The reader expects a solution and gets a closed loop.
3. **Economy:** 85 chars, the shortest candidate; one setup clause, one
   snap, no second beat, nothing explained twice. (Revised in-session
   from 89 chars: cut "the" before the final "Wi-Fi" — same snap, tighter.)
4. **Repeatable:** the catch-22 is universally relatable and retells clean
   without setup.
5. **Precise wording/timing:** the snap lands in the final clause
   ("on the Wi-Fi"); no "funny"/"lol" label, no explanation of the joke.

Runner-up: C4 (ex's birthday — "the only thing that still lets me in"):
strong emotional turn and double meaning, but 124 chars and its turn is
wordplay rather than a structural snap; loses to C9 on criteria 2 and 3,
and on the tie-break (smaller text wins exact-rate ties).

C1 (burglars check the router before the jewelry) is second runner-up:
password-centric and a good turn, but the payoff is more predictable once
the taped password is set up.
