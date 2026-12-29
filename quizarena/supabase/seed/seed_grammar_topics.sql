-- QuizFlow Seed: 30 Grammar Topics & 600 Grammar Tests Metadata
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('present-simple', 'Present Simple', 'Doimiy harakatlar, odatlar va umumiy haqiqatlar.', 'Habits, routines, and general facts.', 'Tenses', 'A2', 1, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('present-continuous', 'Present Continuous', 'Hozirgi paytda davom etayotgan harakatlar.', 'Actions happening right now or temporarily.', 'Tenses', 'A2', 2, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('past-simple', 'Past Simple', 'O''tmishda tugagan aniq harakatlar.', 'Completed actions at a specific time in the past.', 'Tenses', 'A2', 3, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('past-continuous', 'Past Continuous', 'O''tmishdagi ma''lum paytda davom etayotgan harakatlar.', 'Actions in progress at a specific moment in the past.', 'Tenses', 'B1', 4, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('present-perfect', 'Present Perfect', 'Natijasi hozir bilan bog''liq o''tmish harakatlar.', 'Past actions with a present result or life experience.', 'Tenses', 'B1', 5, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('present-perfect-continuous', 'Present Perfect Continuous', 'O''tmishda boshlanib hozirgacha davom etayotgan harakatlar.', 'Actions started in the past and still continuing.', 'Tenses', 'B2', 6, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('past-perfect', 'Past Perfect', 'O''tmishdagi boshqa harakatdan oldin sodir bo''lgan ish.', 'An action completed before another past action.', 'Tenses', 'B2', 7, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('past-perfect-continuous', 'Past Perfect Continuous', 'O''tmishdagi voqeadan oldin davom etgan jarayon.', 'Duration of an action before another past event.', 'Tenses', 'B2–C1', 8, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('future-simple', 'Future Simple', 'Kelajakdagi qarorlar, va''dalar va taxminlar.', 'Spontaneous decisions, promises, and predictions.', 'Tenses', 'A2', 9, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('future-continuous', 'Future Continuous', 'Kelajakdagi aniq paytda davom etayotgan harakat.', 'Actions in progress at a specific future moment.', 'Tenses', 'B2', 10, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('future-perfect', 'Future Perfect', 'Kelajakdagi ma''lum vaqtgacha tugab bo''ladigan ish.', 'Actions completed before a specific future deadline.', 'Tenses', 'B2', 11, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('future-perfect-continuous', 'Future Perfect Continuous', 'Kelajakdagi nuqtagacha qancha vaqt davom etishini bildiradi.', 'Duration of an ongoing action up to a future point.', 'Tenses', 'C1', 12, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('present-perfect-vs-past-simple', 'Present Perfect vs Past Simple', 'Ikkala zamon o''rtasidagi farqni to''g''ri tanlash.', 'Choosing accurately between unfinished and finished past.', 'Tenses', 'B1', 13, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('articles', 'Articles (A / An / The)', 'Noaniq va aniq artikllarni to''g''ri ishlatish.', 'Using indefinite, definite, and zero articles.', 'Nouns & Articles', 'A2–B1', 14, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('countable-uncountable', 'Countable and Uncountable Nouns', 'Sanaladigan va sanalmaydigan otlar qoidalari.', 'Distinguishing countable and uncountable noun patterns.', 'Nouns & Articles', 'A2–B1', 15, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('quantifiers', 'Quantifiers', 'Much, many, few, little, some, any ishlatilishi.', 'Expressing amounts accurately with quantifiers.', 'Nouns & Articles', 'B1', 16, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('subject-verb-agreement', 'Subject-Verb Agreement', 'Ega va kesimning shaxs va sonda moslashuvi.', 'Matching singular and plural subjects with verbs.', 'Nouns & Articles', 'B1–B2', 17, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('modal-verbs', 'Modal Verbs', 'Can, could, must, should, might, ought to.', 'Expressing ability, obligation, advice, and possibility.', 'Verbs & Modals', 'B1–B2', 18, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('passive-voice', 'Passive Voice', 'Majhul nisbat qurilishi va ishlatilishi.', 'Focusing on the action or object rather than the doer.', 'Verbs & Modals', 'B1–B2', 19, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('reported-speech', 'Reported Speech', 'O''zlashtirma gap va zamon moslashuvi.', 'Reporting what someone said with backshifting rules.', 'Verbs & Modals', 'B2', 20, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('gerunds-infinitives', 'Gerunds and Infinitives', 'Fe''l + -ing yoki to + fe''l tanlovi.', 'Choosing between V-ing and to-infinitive patterns.', 'Verbs & Modals', 'B2', 21, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('phrasal-verbs', 'Phrasal Verbs', 'Ko''p ishlatiladigan frazali fe''llar.', 'Mastering common verb + particle combinations.', 'Verbs & Modals', 'B1–B2', 22, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('conditionals', 'Conditionals (Zero, First, Second, Third)', 'Shart ergash gaplarning 4 turi.', 'Real, hypothetical, and past unreal conditional clauses.', 'Clauses & Conditionals', 'B1–C1', 23, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('wish-if-only', 'Wish and If Only', 'Istak va afsuslanishni ifodalash.', 'Expressing present wishes and past regrets.', 'Clauses & Conditionals', 'B2–C1', 24, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('relative-clauses', 'Relative Clauses', 'Who, which, that, whose, where bog''lovchilari.', 'Joining ideas smoothly with defining and non-defining clauses.', 'Clauses & Conditionals', 'B2', 25, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('prepositions', 'Prepositions', 'Vaqt, joy va harakat predloglari (in, on, at).', 'Using prepositions of time, place, and movement.', 'Modifiers & Structure', 'A2–B1', 26, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('comparatives-superlatives', 'Comparatives and Superlatives', 'Sifatlarning qiyosiy va orttirma darajalari.', 'Comparing two or more items accurately.', 'Modifiers & Structure', 'A2–B1', 27, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('adjective-adverb', 'Adjective and Adverb', 'Sifat va ravishni farqlash va to''g''ri ishlatish.', 'Knowing when to modify nouns vs verbs/adjectives.', 'Modifiers & Structure', 'B1', 28, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('question-forms', 'Question Forms', 'So''roq gap tuzish va yordamchi fe''llar.', 'Building direct, tag, and indirect questions properly.', 'Modifiers & Structure', 'A2–B1', 29, 20) on conflict (slug) do nothing;
insert into public.grammar_topics (slug, title, description_uz, description_en, group_name, cefr_level, sort_order, tests_count) values ('conjunctions', 'Conjunctions', 'Although, because, despite, however, unless.', 'Connecting clauses with clear contrast and cause.', 'Modifiers & Structure', 'B1–B2', 30, 20) on conflict (slug) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='present-simple'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='present-simple'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='present-simple'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='present-simple'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='present-simple'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='present-simple'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='present-simple'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-simple'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-simple'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-simple'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-simple'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-simple'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-simple'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-simple'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-simple'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='present-simple'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='present-simple'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='present-simple'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='present-simple'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='present-simple'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='present-continuous'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='present-continuous'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='present-continuous'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='present-continuous'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='present-continuous'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='present-continuous'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='present-continuous'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-continuous'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-continuous'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-continuous'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-continuous'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-continuous'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-continuous'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-continuous'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-continuous'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='present-continuous'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='present-continuous'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='present-continuous'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='present-continuous'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='present-continuous'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='past-simple'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='past-simple'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='past-simple'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='past-simple'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='past-simple'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='past-simple'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='past-simple'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-simple'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-simple'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-simple'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-simple'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-simple'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-simple'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-simple'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-simple'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='past-simple'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='past-simple'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='past-simple'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='past-simple'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='past-simple'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='past-continuous'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='past-continuous'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='past-continuous'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='past-continuous'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='past-continuous'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='past-continuous'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='past-continuous'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-continuous'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-continuous'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-continuous'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-continuous'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-continuous'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-continuous'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-continuous'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-continuous'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='past-continuous'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='past-continuous'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='past-continuous'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='past-continuous'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='past-continuous'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='present-perfect'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='present-perfect-continuous'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect-continuous'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='past-perfect'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='past-perfect'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='past-perfect'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='past-perfect'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='past-perfect'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='past-perfect'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='past-perfect'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='past-perfect'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='past-perfect'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='past-perfect'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='past-perfect'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='past-perfect'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='past-perfect-continuous'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='past-perfect-continuous'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='future-simple'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='future-simple'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='future-simple'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='future-simple'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='future-simple'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='future-simple'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='future-simple'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-simple'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-simple'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-simple'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-simple'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-simple'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-simple'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-simple'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-simple'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='future-simple'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='future-simple'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='future-simple'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='future-simple'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='future-simple'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='future-continuous'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='future-continuous'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='future-continuous'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='future-continuous'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='future-continuous'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='future-continuous'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='future-continuous'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-continuous'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-continuous'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-continuous'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-continuous'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-continuous'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-continuous'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-continuous'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-continuous'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='future-continuous'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='future-continuous'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='future-continuous'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='future-continuous'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='future-continuous'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='future-perfect'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='future-perfect'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='future-perfect'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='future-perfect'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='future-perfect'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='future-perfect'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='future-perfect'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='future-perfect'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='future-perfect'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='future-perfect'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='future-perfect'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='future-perfect'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='future-perfect-continuous'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='future-perfect-continuous'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='present-perfect-vs-past-simple'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='articles'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='articles'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='articles'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='articles'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='articles'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='articles'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='articles'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='articles'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='articles'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='articles'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='articles'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='articles'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='articles'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='articles'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='articles'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='articles'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='articles'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='articles'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='articles'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='articles'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='countable-uncountable'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='countable-uncountable'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='quantifiers'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='quantifiers'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='quantifiers'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='quantifiers'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='quantifiers'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='quantifiers'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='quantifiers'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='quantifiers'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='quantifiers'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='quantifiers'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='quantifiers'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='quantifiers'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='quantifiers'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='quantifiers'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='quantifiers'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='quantifiers'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='quantifiers'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='quantifiers'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='quantifiers'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='quantifiers'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='subject-verb-agreement'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='subject-verb-agreement'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='modal-verbs'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='modal-verbs'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='passive-voice'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='passive-voice'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='passive-voice'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='passive-voice'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='passive-voice'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='passive-voice'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='passive-voice'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='passive-voice'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='passive-voice'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='passive-voice'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='passive-voice'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='passive-voice'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='passive-voice'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='passive-voice'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='passive-voice'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='passive-voice'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='passive-voice'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='passive-voice'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='passive-voice'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='passive-voice'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='reported-speech'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='reported-speech'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='reported-speech'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='reported-speech'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='reported-speech'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='reported-speech'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='reported-speech'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='reported-speech'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='reported-speech'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='reported-speech'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='reported-speech'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='reported-speech'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='reported-speech'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='reported-speech'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='reported-speech'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='reported-speech'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='reported-speech'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='reported-speech'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='reported-speech'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='reported-speech'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='gerunds-infinitives'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='gerunds-infinitives'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='phrasal-verbs'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='phrasal-verbs'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='conditionals'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='conditionals'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='conditionals'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='conditionals'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='conditionals'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='conditionals'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='conditionals'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='conditionals'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='conditionals'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='conditionals'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='conditionals'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='conditionals'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='conditionals'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='conditionals'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='conditionals'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='conditionals'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='conditionals'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='conditionals'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='conditionals'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='conditionals'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='wish-if-only'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='wish-if-only'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='relative-clauses'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='relative-clauses'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='prepositions'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='prepositions'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='prepositions'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='prepositions'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='prepositions'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='prepositions'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='prepositions'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='prepositions'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='prepositions'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='prepositions'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='prepositions'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='prepositions'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='prepositions'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='prepositions'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='prepositions'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='prepositions'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='prepositions'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='prepositions'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='prepositions'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='prepositions'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='comparatives-superlatives'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='comparatives-superlatives'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='adjective-adverb'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='adjective-adverb'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='question-forms'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='question-forms'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='question-forms'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='question-forms'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='question-forms'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='question-forms'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='question-forms'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='question-forms'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='question-forms'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='question-forms'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='question-forms'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='question-forms'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='question-forms'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='question-forms'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='question-forms'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='question-forms'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='question-forms'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='question-forms'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='question-forms'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='question-forms'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;

insert into public.grammar_tests (topic_id, test_number, title, difficulty, questions_count) values
((select id from public.grammar_topics where slug='conjunctions'), 1, 'Test 01', 'beginner', 15),
((select id from public.grammar_topics where slug='conjunctions'), 2, 'Test 02', 'beginner', 15),
((select id from public.grammar_topics where slug='conjunctions'), 3, 'Test 03', 'beginner', 15),
((select id from public.grammar_topics where slug='conjunctions'), 4, 'Test 04', 'beginner', 15),
((select id from public.grammar_topics where slug='conjunctions'), 5, 'Test 05', 'beginner', 15),
((select id from public.grammar_topics where slug='conjunctions'), 6, 'Test 06', 'beginner', 15),
((select id from public.grammar_topics where slug='conjunctions'), 7, 'Test 07', 'intermediate', 15),
((select id from public.grammar_topics where slug='conjunctions'), 8, 'Test 08', 'intermediate', 15),
((select id from public.grammar_topics where slug='conjunctions'), 9, 'Test 09', 'intermediate', 15),
((select id from public.grammar_topics where slug='conjunctions'), 10, 'Test 10', 'intermediate', 15),
((select id from public.grammar_topics where slug='conjunctions'), 11, 'Test 11', 'intermediate', 15),
((select id from public.grammar_topics where slug='conjunctions'), 12, 'Test 12', 'intermediate', 15),
((select id from public.grammar_topics where slug='conjunctions'), 13, 'Test 13', 'intermediate', 15),
((select id from public.grammar_topics where slug='conjunctions'), 14, 'Test 14', 'intermediate', 15),
((select id from public.grammar_topics where slug='conjunctions'), 15, 'Test 15', 'advanced', 15),
((select id from public.grammar_topics where slug='conjunctions'), 16, 'Test 16', 'advanced', 15),
((select id from public.grammar_topics where slug='conjunctions'), 17, 'Test 17', 'advanced', 15),
((select id from public.grammar_topics where slug='conjunctions'), 18, 'Test 18', 'advanced', 15),
((select id from public.grammar_topics where slug='conjunctions'), 19, 'Test 19', 'advanced', 15),
((select id from public.grammar_topics where slug='conjunctions'), 20, 'Test 20', 'advanced', 15)
on conflict (topic_id, test_number) do nothing;
