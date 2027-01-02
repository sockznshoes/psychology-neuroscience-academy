# CorCon Learning Intelligence: Secure AI Service Setup

## What is already included

The Learning Coach is a primary Independent Learner destination. Its adaptive analysis combines:

- Lesson Practice quiz attempts, including question-level correct/incorrect signals.
- Examination Center results, grouped by lesson.
- Overall accuracy, response volume, recent performance trends, and vocabulary concepts that appear in missed questions.

The adaptive study recommendations run locally and do not require an external model. Completed lesson quizzes and practice exams refresh the Learning Coach automatically. Their result screens also link directly to the Coach.

The optional generative layer uses the protected Supabase Edge Function at **supabase/functions/corcon-learning-intelligence/index.ts**. No API key is present in website JavaScript.

## Adult-operator activation only

Generative coaching is disabled by default. Do not enable it merely because the code is deployed.

The AI provider is an external service. OpenAI's current Terms of Use state that users under 18 need parent or legal guardian permission. OpenAI also publishes additional safety guidance for applications serving minors. An adult platform operator must first establish and document the required permission process, privacy notice, and child-safety review for every eligible minor account. Do not ask students to provide this permission on behalf of a parent or guardian.

Reference policies:
- [OpenAI Terms of Use](https://platform.openai.com/terms-of-use)
- [OpenAI API: Under-18 guidance](https://developers.openai.com/api/docs/guides/safety-checks/under-18-api-guidance)
- [OpenAI API: Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs)
- [OpenAI API: Data controls and retention](https://developers.openai.com/api/docs/guides/your-data)

Only an adult platform operator who has authority to manage the CorCon service should deploy or configure the model provider.

## Deployment

1. Deploy **supabase/functions/corcon-learning-intelligence/index.ts** as the Supabase Edge Function named **corcon-learning-intelligence**.
2. Confirm **supabase/config.toml** includes the function configuration with verify_jwt set to false. The function verifies the bearer session itself with auth.getUser() and then verifies the Student role and Individual Learner mode using the user's own RLS-scoped client.
3. In the Supabase Edge Function secrets/environment configuration, the adult operator supplies:
   - **OPENAI_API_KEY**: the server-side provider credential.
   - **CORCON_LEARNING_AI_ENABLED=true**: explicit service enablement.
   - **CORCON_LEARNING_AI_GUARDIAN_PERMISSION_CONFIRMED=true**: an adult-operator attestation that the required guardian-permission process has been completed for eligible minor users.
   - **CORCON_LEARNING_AI_DATA_RETENTION_REVIEWED=true**: an adult-operator attestation that provider retention settings and the data CorCon sends have been reviewed and approved for the intended users.
   - **CORCON_LEARNING_AI_MODEL=gpt-6.1-terra**: optional model selection; the code uses this default when unset.
4. Supabase supplies SUPABASE_URL and the publishable/anon key. The function does not need a service-role key.
5. Test with an authorized Independent Learner account. Confirm that classroom students, teachers, and developers are rejected by the server-side account-mode checks.

If the model secret or any enablement flag is missing, the Edge Function returns a clear unavailable response and the local adaptive recommendations remain usable.

## Data boundaries

The website sends only a bounded assessment summary to the Edge Function: lesson IDs and titles, course/subject/level labels, attempt and response counts, accuracy, coarse recent trend, a few missed vocabulary labels, and aggregate assessment counts.

The model request does not contain the learner's name, email, account ID, raw question text, selected or correct answer text, personal notes, journal content, or research-project content. The OpenAI Responses API request sets store to false, which controls application-state storage but does not by itself disable abuse-monitoring logs. OpenAI documents default abuse-monitoring retention of up to 30 days for API content; eligible organizations may separately apply for Modified Abuse Monitoring or Zero Data Retention. The adult operator must review the current data controls and choose an appropriate configuration before enabling the service. OpenAI's under-18 guidance says personal data of children under 13 or the applicable age of digital consent must not be processed unless Zero Data Retention is implemented first. Because this academy may serve minors, the operator must ensure age-appropriate safeguards and prevent ineligible accounts from using the generative feature. Recommendations are restricted on the server to lesson IDs supplied in that learner's assessment summary, then checked again in the browser before display.

The model is instructed to treat scores as limited evidence about CorCon practice items, not as intelligence, diagnoses, predicted grades, or fixed ability. The browser presents the adaptive plan even when the model service is disabled or unavailable.

## No database migration

This feature reads existing account-mode records and the existing private browser/account learning history. It does not add a table or require a new SQL migration. The Edge Function itself must still be deployed separately: GitHub Pages deploys website files, not Supabase functions.
