import { NextResponse } from "next/server";

export const revalidate = 300; // Cache for 5 minutes

export async function GET() {
  let totalSolvedCount = 1006;
  let leetcodeSolved = 700;
  let leetcodeRating = 1959;
  let codeforcesSolved = 180;
  let codeforcesRating = 1342;
  let codechefSolved = 140;
  let codechefRating = 1695;

  // 1. Fetch live Codolio profile stats for handle Byte_Recon (Total across all platforms)
  try {
    const codolioRes = await fetch("https://codolio.com/profile/Byte_Recon", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
      next: { revalidate: 300 },
    });

    if (codolioRes.ok) {
      const html = await codolioRes.text();
      const match =
        html.match(/Total Questions[\s\S]*?(\d{3,4})/i) ||
        html.match(/"totalQuestions"\s*:\s*(\d+)/i) ||
        html.match(/"questionsSolved"\s*:\s*(\d+)/i);

      if (match && match[1]) {
        const parsed = Number.parseInt(match[1], 10);
        if (!Number.isNaN(parsed) && parsed > 500) {
          totalSolvedCount = parsed;
        }
      }
    }
  } catch (err) {
    console.error("Codolio fetch error:", err);
  }

  // 2. Fetch LeetCode Stats & Rating for OmUmale19
  try {
    const lcRes = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0",
      },
      body: JSON.stringify({
        query: `
          query getUserStats($username: String!) {
            matchedUser(username: $username) {
              submitStatsGlobal {
                acSubmissionNum {
                  difficulty
                  count
                }
              }
              userContestRanking {
                rating
              }
            }
          }
        `,
        variables: { username: "OmUmale19" },
      }),
      next: { revalidate: 300 },
    });

    if (lcRes.ok) {
      const lcJson = await lcRes.json();
      const acNums = lcJson?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum;
      if (acNums) {
        const allItem = acNums.find((item: { difficulty: string }) => item.difficulty === "All");
        if (allItem?.count) {
          leetcodeSolved = allItem.count;
        }
      }
      const rating = lcJson?.data?.matchedUser?.userContestRanking?.rating;
      if (rating) {
        leetcodeRating = Math.round(rating);
      }
    }
  } catch (err) {
    console.error("LeetCode fetch error:", err);
  }

  // Fallback to Alfa LeetCode API if GraphQL was rate-limited
  if (leetcodeSolved === 700) {
    try {
      const alfaRes = await fetch("https://alfa-leetcode-api.onrender.com/OmUmale19/solved", {
        next: { revalidate: 300 },
      });
      if (alfaRes.ok) {
        const alfaJson = await alfaRes.json();
        if (alfaJson.solvedProblem) {
          leetcodeSolved = alfaJson.solvedProblem;
        }
      }
    } catch {
      // Ignore fallback error
    }
  }

  // 3. Fetch Codeforces Stats & Rating for OmUmale19
  try {
    const cfRes = await fetch("https://codeforces.com/api/user.status?handle=OmUmale19", {
      next: { revalidate: 300 },
    });
    if (cfRes.ok) {
      const cfJson = await cfRes.json();
      if (cfJson.status === "OK" && Array.isArray(cfJson.result)) {
        const solvedProblems = new Set<string>();
        cfJson.result.forEach((sub: { verdict?: string; problem?: { contestId?: number; index?: string } }) => {
          if (sub.verdict === "OK" && sub.problem) {
            solvedProblems.add(`${sub.problem.contestId}-${sub.problem.index}`);
          }
        });
        if (solvedProblems.size > 0) {
          codeforcesSolved = solvedProblems.size;
        }
      }
    }

    const cfInfoRes = await fetch("https://codeforces.com/api/user.info?handles=OmUmale19", {
      next: { revalidate: 300 },
    });
    if (cfInfoRes.ok) {
      const cfInfoJson = await cfInfoRes.json();
      if (cfInfoJson.status === "OK" && cfInfoJson.result?.[0]?.rating) {
        codeforcesRating = cfInfoJson.result[0].rating;
      }
    }
  } catch (err) {
    console.error("Codeforces fetch error:", err);
  }

  return NextResponse.json({
    updatedAt: new Date().toISOString(),
    totalSolved: `${totalSolvedCount}+`,
    totalSolvedExact: totalSolvedCount,
    codolioProfile: "https://codolio.com/profile/Byte_Recon",
    leetcode: {
      solved: leetcodeSolved,
      solvedText: `${leetcodeSolved}+ problems solved`,
      rating: leetcodeRating,
    },
    codeforces: {
      solved: codeforcesSolved,
      solvedText: `${codeforcesSolved}+ problems solved`,
      rating: codeforcesRating,
    },
    codechef: {
      solved: codechefSolved,
      solvedText: `${codechefSolved}+ problems solved`,
      rating: codechefRating,
    },
  });
}
