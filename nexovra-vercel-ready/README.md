NEXOVRA portfolio — Netlify form fix (v3)

Deploy:
1. Extract this ZIP.
2. In Netlify, open the NEXOVRA site and go to Deploys.
3. Drag the extracted folder (the folder containing index.html and images/) into the manual deploy area.
4. Wait for the deploy to finish, then open the published site URL.

Contact form:
- The contact form is marked with data-netlify="true" and has a hidden form-name field.
- Submission is sent to Netlify in the background; the page should no longer jump to the top.
- The form displays an on-page success or failure message.
- Netlify must have form detection enabled and the deployed version must contain this index.html.

Important:
- After deploying, inspect Netlify > Forms > Submissions. A successful message should appear there.
- The email notification configured in Netlify will send only after Netlify receives a submission.
- If submissions still remain at zero, check that this exact deployed site is the same site whose Forms dashboard you are viewing.
