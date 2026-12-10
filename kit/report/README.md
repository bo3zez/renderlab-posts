# Render Lab weekly report

A pinned page Saud opens every week: https://claude.ai/artifact/7kVBn3Px5gYtKsWwCC3MxK (artifact slug 36a92f26-f538-415e-9eaa-15cd35516138).

- `history.json` keeps one entry per week (Friday to Thursday, the last 7 full days). It is the only memory of earlier weeks: Instagram data goes back 30 days only and the follower total has no history, so never drop or rewrite older entries.
- `build_report.py out.html` builds the page from history.json. The last entry is the current week, the one before it is the comparison. Green means the number rose, red means it fell.
- Each entry: start, end, generated_at, followers_total, new_followers, views, reach, views_non_followers, interactions, accounts_engaged, likes, comments, saves, shares, summary, posts[], issues[], done[], needs[].
- reach and reach_non_followers are not additive: pull them for the whole week without the date field.
- All text is in Saud's dialect pattern (../STYLE.md), short, with real numbers only.
